import React from 'react';

/**
 * 로봇 컴포넌트 - 운반 중인 아이템 표시 (선택)
 */
function Robot({ carryingItemType = null }) {
  return (
    <div className={`cell robot ${carryingItemType ? 'carrying' : ''}`} title="로봇">
      <div className="robot-icon">
        <span className="robot-body">🤖</span>
        {carryingItemType && (
          <span className={`carried-item item-${carryingItemType.toLowerCase()}`}>
            {carryingItemType}
          </span>
        )}
      </div>
    </div>
  );
}

export default Robot;
