import React from 'react';

/**
 * 장애물 셀 컴포넌트 - 로봇 이동 차단
 */
function Obstacle() {
  return (
    <div className="cell obstacle" title="장애물">
      <div className="obstacle-icon">⊠</div>
    </div>
  );
}

export default Obstacle;
