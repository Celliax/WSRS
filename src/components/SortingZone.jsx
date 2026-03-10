import React from 'react';

/**
 * 정렬 존 - 아이템 배치 목적지 (A, B, C)
 */
function SortingZone({ type = 'A' }) {
  const colors = { A: 'zone-a', B: 'zone-b', C: 'zone-c' };
  return (
    <div className={`cell sorting-zone ${colors[type]}`} title={`존 ${type}`}>
      <span className="zone-label">{type}</span>
    </div>
  );
}

export default SortingZone;
