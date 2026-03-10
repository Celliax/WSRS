import React, { useState, useCallback } from 'react';
import WarehouseGrid, { GRID_SIZE } from './components/WarehouseGrid';
import ControlPanel from './components/ControlPanel';
import { aStar } from './algorithms/aStar';
import { findNearestItem, getFullPath } from './algorithms/pathUtils';

// 빈 그리드 생성
const createEmptyGrid = () =>
  Array(GRID_SIZE)
    .fill(null)
    .map(() =>
      Array(GRID_SIZE)
        .fill(null)
        .map(() => ({ type: 'empty' }))
    );

// 로봇이 (0, 0)에 있는 초기 그리드
const getInitialGrid = () => {
  const grid = createEmptyGrid();
  grid[0][0] = { type: 'robot', carryingItemType: null };
  return grid;
};

// 경로 탐색을 위해 그리드에서 데이터 추출
const getGridData = (grid) => {
  const items = [];
  const zones = []; // {x, y, type}
  const obstacles = new Set();
  let robotPos = null;

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = grid[y][x];
      if (cell.type === 'robot') robotPos = { x, y };
      if (cell.type === 'item') items.push({ x, y, type: cell.itemType });
      if (cell.type === 'zone') zones.push({ x, y, type: cell.itemType });
      if (cell.type === 'obstacle') obstacles.add(`${x},${y}`);
    }
  }
  return { items, zones, obstacles, robotPos };
};

// 아이템 타입에 해당하는 존 위치 반환 (로봇 기준 가장 가까운)
const getZoneForType = (zones, type, fromPos, gridSize, obstacles) => {
  const matching = zones.filter((z) => z.type === type);
  if (matching.length === 0) return null;
  if (matching.length === 1) return matching[0];
  let nearest = matching[0];
  let shortest = aStar(fromPos, nearest, gridSize, obstacles).length;
  for (let i = 1; i < matching.length; i++) {
    const len = aStar(fromPos, matching[i], gridSize, obstacles).length;
    if (len < shortest) {
      shortest = len;
      nearest = matching[i];
    }
  }
  return nearest;
};

const MOVE_INTERVAL = 250; // 스텝당 밀리초

function App() {
  const [grid, setGrid] = useState(getInitialGrid);
  const [selectedTool, setSelectedTool] = useState('item');
  const [selectedItemType, setSelectedItemType] = useState('A');
  const [isSimulating, setIsSimulating] = useState(false);
  const [pathPreview, setPathPreview] = useState([]);
  const [stats, setStats] = useState({ itemsSorted: 0, distanceTraveled: 0 });

  const handleCellClick = useCallback(
    (x, y) => {
      const cell = grid[y][x];

      if (selectedTool === 'erase') {
        if (cell.type === 'robot') return; // 로봇은 지우지 않음
        setGrid((prev) => {
          const next = prev.map((row) => row.map((c) => ({ ...c })));
          next[y][x] = { type: 'empty' };
          return next;
        });
        return;
      }

      if (selectedTool === 'item') {
        if (cell.type === 'empty' || cell.type === 'obstacle') {
          setGrid((prev) => {
            const next = prev.map((row) => row.map((c) => ({ ...c })));
            next[y][x] = { type: 'item', itemType: selectedItemType };
            return next;
          });
        }
      }

      if (selectedTool === 'obstacle') {
        if (cell.type === 'empty' || cell.type === 'item' || cell.type === 'zone') {
          setGrid((prev) => {
            const next = prev.map((row) => row.map((c) => ({ ...c })));
            next[y][x] = { type: 'obstacle' };
            return next;
          });
        }
      }

      if (selectedTool === 'zone') {
        if (cell.type === 'empty' || cell.type === 'obstacle') {
          setGrid((prev) => {
            const next = prev.map((row) => row.map((c) => ({ ...c })));
            next[y][x] = { type: 'zone', itemType: selectedItemType };
            return next;
          });
        }
      }
    },
    [grid, selectedTool, selectedItemType]
  );

  const runSimulation = useCallback(async () => {
    const { items, zones, obstacles, robotPos } = getGridData(grid);
    if (items.length === 0) {
      alert('정렬할 아이템이 없습니다. 먼저 아이템을 배치해주세요.');
      return;
    }
    if (zones.length === 0) {
      alert('정렬 존이 없습니다. 최소 하나의 존(A, B, 또는 C)을 배치해주세요.');
      return;
    }

    const hasZoneForEachItem = items.every((item) =>
      zones.some((z) => z.type === item.type)
    );
    if (!hasZoneForEachItem) {
      alert('각 아이템 타입에 맞는 정렬 존이 필요합니다. (예: 아이템 A → 존 A)');
      return;
    }

    setIsSimulating(true);
    setStats({ itemsSorted: 0, distanceTraveled: 0 });

    let currentGrid = grid.map((row) => row.map((c) => ({ ...c })));
    let robotPosition = { ...robotPos };
    let carryingItemType = null;
    let currentItems = [...items];
    let totalDistance = 0;
    let itemsSorted = 0;

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const updateGridAt = (x, y, cell) => {
      setGrid((prev) => {
        const next = prev.map((r) => r.map((c) => ({ ...c })));
        next[y][x] = cell;
        return next;
      });
      currentGrid = currentGrid.map((r) => r.map((c) => ({ ...c })));
      currentGrid[y][x] = { ...cell };
    };

    const setRobotAt = (x, y, carryingItemType = null) => {
      const [oldX, oldY] = [robotPosition.x, robotPosition.y];
      if (oldX !== undefined && oldY !== undefined) {
        updateGridAt(oldX, oldY, { type: 'empty' });
      }
      robotPosition = { x, y };
      updateGridAt(x, y, { type: 'robot', carryingItemType });
    };

    while (currentItems.length > 0) {
      // 시뮬레이션 중 장애물은 변하지 않음 - 초기 집합 사용
      const obstaclesSet = new Set(obstacles);

      const nearest = findNearestItem(
        robotPosition,
        currentItems,
        GRID_SIZE,
        obstaclesSet
      );
      if (!nearest) break;

      const zonePos = getZoneForType(
        zones,
        nearest.type,
        { x: nearest.x, y: nearest.y },
        GRID_SIZE,
        obstaclesSet
      );
      if (!zonePos) break;

      const { fullPath } = getFullPath(
        robotPosition,
        nearest,
        zonePos,
        GRID_SIZE,
        obstaclesSet,
        currentItems
      );

      if (fullPath.length === 0) {
        break; // 경로 없음, 해당 아이템 건너뜀 (예: 도달 불가)
      }

      setPathPreview(fullPath);

      for (let i = 0; i < fullPath.length; i++) {
        const { x, y } = fullPath[i];
        const atItem = x === nearest.x && y === nearest.y;
        const atZone = x === zonePos.x && y === zonePos.y;

        if (atItem && !carryingItemType) {
          carryingItemType = nearest.type;
          setRobotAt(x, y, carryingItemType);
          currentItems = currentItems.filter(
            (it) => !(it.x === x && it.y === y && it.type === nearest.type)
          );
          totalDistance += 1;
        } else if (atZone && carryingItemType) {
          setRobotAt(x, y, null);
          carryingItemType = null;
          itemsSorted++;
          totalDistance += 1;
        } else {
          setRobotAt(x, y, carryingItemType);
          totalDistance += 1;
        }

        setStats({ itemsSorted, distanceTraveled: totalDistance });
        await sleep(MOVE_INTERVAL);
      }

      setPathPreview([]);
    }

    setIsSimulating(false);
    setPathPreview([]);
  }, [grid]);

  const handleReset = useCallback(() => {
    setGrid(getInitialGrid());
    setPathPreview([]);
    setStats({ itemsSorted: 0, distanceTraveled: 0 });
  }, []);

  const handleRandomItems = useCallback(() => {
    const types = ['A', 'B', 'C'];
    setGrid((prev) => {
      const next = prev.map((row) => row.map((c) => ({ ...c })));
      let count = 0;
      while (count < 8) {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        const cell = next[y][x];
        if (cell.type === 'empty') {
          next[y][x] = {
            type: 'item',
            itemType: types[Math.floor(Math.random() * 3)],
          };
          count++;
        }
      }
      return next;
    });
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>창고 분류 로봇 시뮬레이션</h1>
        <p>아이템, 존, 장애물을 배치하고 시뮬레이션을 시작하세요!</p>
      </header>

      <main className="app-main">
        <WarehouseGrid
          grid={grid}
          onCellClick={handleCellClick}
          pathPreview={pathPreview}
          isSimulating={isSimulating}
        />
        <ControlPanel
          selectedTool={selectedTool}
          onToolChange={setSelectedTool}
          selectedItemType={selectedItemType}
          onItemTypeChange={setSelectedItemType}
          onStartSimulation={runSimulation}
          onReset={handleReset}
          onRandomItems={handleRandomItems}
          isSimulating={isSimulating}
          stats={stats}
        />
      </main>
    </div>
  );
}

export default App;
