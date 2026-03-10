/**
 * A* 경로 탐색 알고리즘
 * 그리드 이동 (상, 하, 좌, 우)
 * 장애물을 피한 최단 경로 반환
 */

/**
 * A* 휴리스틱 거리 (맨해튼 거리)
 * @param {Object} a - 위치 {x, y}
 * @param {Object} b - 위치 {x, y}
 * @returns {number} 맨해튼 거리
 */
export function heuristic(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

/**
 * 그리드 이동 시 유효한 이웃 셀 반환 (상, 하, 좌, 우)
 * @param {Object} pos - 현재 위치 {x, y}
 * @param {number} gridSize - 그리드 크기 (예: 10x10이면 10)
 * @param {Set} obstacles - 장애물 위치 집합 ("x,y" 문자열)
 * @returns {Array} 이동 가능한 이웃 위치 배열
 */
export function getNeighbors(pos, gridSize, obstacles) {
  const neighbors = [];
  const directions = [
    { x: 0, y: -1 },  // 상
    { x: 0, y: 1 },   // 하
    { x: -1, y: 0 },  // 좌
    { x: 1, y: 0 },   // 우
  ];

  for (const dir of directions) {
    const nx = pos.x + dir.x;
    const ny = pos.y + dir.y;

    if (nx >= 0 && nx < gridSize && ny >= 0 && ny < gridSize) {
      const key = `${nx},${ny}`;
      if (!obstacles.has(key)) {
        neighbors.push({ x: nx, y: ny });
      }
    }
  }
  return neighbors;
}

/**
 * A* 경로 탐색 - 출발지에서 목표지까지 최단 경로 반환
 * @param {Object} start - 출발 위치 {x, y}
 * @param {Object} goal - 목표 위치 {x, y}
 * @param {number} gridSize - 그리드 크기
 * @param {Set} obstacles - 장애물 위치 집합 ("x,y" 문자열)
 * @returns {Array} 출발 제외 출발~목표 위치 배열, 경로 없으면 빈 배열
 */
export function aStar(start, goal, gridSize, obstacles) {
  const posToKey = (pos) => `${pos.x},${pos.y}`;
  const obstaclesSet = obstacles || new Set();

  const openSet = new Map();   // key -> { pos, gScore, fScore }
  const cameFrom = new Map();  // key -> 이전 위치
  const gScore = new Map();    // key -> 출발지부터 비용
  const closedSet = new Set();

  const startKey = posToKey(start);
  const goalKey = posToKey(goal);

  gScore.set(startKey, 0);
  openSet.set(startKey, {
    pos: start,
    gScore: 0,
    fScore: heuristic(start, goal),
  });

  while (openSet.size > 0) {
    // fScore가 가장 낮은 노드 선택
    let currentKey = null;
    let lowestF = Infinity;
    for (const [key, node] of openSet) {
      if (node.fScore < lowestF) {
        lowestF = node.fScore;
        currentKey = key;
      }
    }

    if (!currentKey) break;

    const current = openSet.get(currentKey).pos;
    openSet.delete(currentKey);
    closedSet.add(currentKey);

    if (currentKey === goalKey) {
      // 경로 복원
      const path = [];
      let trace = goal;
      while (trace) {
        path.unshift(trace);
        trace = cameFrom.get(posToKey(trace));
      }
      // 출발지는 경로에서 제외 (로봇이 이미 그 위치에 있음)
      return path.slice(1);
    }

    const neighbors = getNeighbors(current, gridSize, obstaclesSet);

    for (const neighbor of neighbors) {
      const neighborKey = posToKey(neighbor);
      if (closedSet.has(neighborKey)) continue;

      const tentativeG = gScore.get(currentKey) + 1;

      if (!openSet.has(neighborKey)) {
        cameFrom.set(neighborKey, current);
        gScore.set(neighborKey, tentativeG);
        openSet.set(neighborKey, {
          pos: neighbor,
          gScore: tentativeG,
          fScore: tentativeG + heuristic(neighbor, goal),
        });
      } else if (tentativeG < gScore.get(neighborKey)) {
        cameFrom.set(neighborKey, current);
        gScore.set(neighborKey, tentativeG);
        openSet.set(neighborKey, {
          pos: neighbor,
          gScore: tentativeG,
          fScore: tentativeG + heuristic(neighbor, goal),
        });
      }
    }
  }

  return []; // 경로 없음
}
