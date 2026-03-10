import React from 'react';

/**
 * 아이템 셀 컴포넌트 - A, B, C 타입
 */
function Item({ type = 'A' }) {
  const colors = { A: 'item-a', B: 'item-b', C: 'item-c' };
  return (
    <div className={`cell item ${colors[type]}`} title={`아이템 ${type}`}>
      <span className="item-label">{type}</span>
    </div>
  );
}

export default Item;
