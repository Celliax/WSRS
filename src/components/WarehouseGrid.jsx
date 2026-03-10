import React from 'react';
import Robot from './Robot';
import Item from './Item';
import SortingZone from './SortingZone';
import Obstacle from './Obstacle';

const GRID_SIZE = 10;

/**
 * 창고 그리드 - 10x10 그리드, 클릭 처리
 * 셀 타입에 따라 각 셀 렌더링
 */
function WarehouseGrid({ grid, onCellClick, pathPreview = [], isSimulating }) {
  return (
    <div className="warehouse-grid-container">
      <div 
        className={`warehouse-grid ${isSimulating ? 'simulating' : ''}`}
        style={{ '--grid-size': GRID_SIZE }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isPath = pathPreview.some(p => p.x === x && p.y === y);
            const cellKey = `${x}-${y}`;

            return (
              <div
                key={cellKey}
                className={`grid-cell ${isPath ? 'path-preview' : ''}`}
                onClick={() => !isSimulating && onCellClick(x, y)}
                data-x={x}
                data-y={y}
              >
                {cell.type === 'robot' && (
                  <Robot carryingItemType={cell.carryingItemType} />
                )}
                {cell.type === 'item' && <Item type={cell.itemType} />}
                {cell.type === 'zone' && <SortingZone type={cell.itemType} />}
                {cell.type === 'obstacle' && <Obstacle />}
                {cell.type === 'empty' && <div className="cell empty" />}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default WarehouseGrid;
export { GRID_SIZE };
