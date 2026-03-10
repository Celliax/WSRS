import React from 'react';

const TOOLS = [
  { id: 'item', label: '아이템 배치', icon: '📦' },
  { id: 'obstacle', label: '장애물 배치', icon: '⊠' },
  { id: 'zone', label: '정렬 존 배치', icon: '📥' },
  { id: 'erase', label: '지우기', icon: '🗑' },
];

const ITEM_TYPES = ['A', 'B', 'C'];

/**
 * 컨트롤 패널 - 도구 선택, 아이템 타입, 시뮬레이션 버튼
 */
function ControlPanel({
  selectedTool,
  onToolChange,
  selectedItemType,
  onItemTypeChange,
  onStartSimulation,
  onReset,
  onRandomItems,
  isSimulating,
  stats,
}) {
  return (
    <div className="control-panel">
      <h2 className="panel-title">컨트롤 패널</h2>

      <section className="panel-section">
        <h3>도구</h3>
        <div className="tool-buttons">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              className={`tool-btn ${selectedTool === tool.id ? 'active' : ''}`}
              onClick={() => onToolChange(tool.id)}
              disabled={isSimulating}
              title={tool.label}
            >
              <span className="tool-icon">{tool.icon}</span>
              <span className="tool-label">{tool.label}</span>
            </button>
          ))}
        </div>
      </section>

      {(selectedTool === 'item' || selectedTool === 'zone') && (
        <section className="panel-section">
          <h3>타입</h3>
          <div className="item-type-buttons">
            {ITEM_TYPES.map((type) => (
              <button
                key={type}
                className={`type-btn ${selectedItemType === type ? 'active' : ''} type-${type.toLowerCase()}`}
                onClick={() => onItemTypeChange(type)}
                disabled={isSimulating}
              >
                {type}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="panel-section">
        <h3>시뮬레이션</h3>
        <div className="simulation-buttons">
          <button
            className="btn-primary"
            onClick={onStartSimulation}
            disabled={isSimulating}
          >
            {isSimulating ? '실행 중...' : '▶ 시작'}
          </button>
          <button
            className="btn-secondary"
            onClick={onReset}
            disabled={isSimulating}
          >
            초기화
          </button>
          <button
            className="btn-tertiary"
            onClick={onRandomItems}
            disabled={isSimulating}
          >
            랜덤 아이템
          </button>
        </div>
      </section>

      {stats && (
        <section className="panel-section stats-section">
          <h3>통계</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">정렬 완료</span>
              <span className="stat-value">{stats.itemsSorted}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">이동 거리</span>
              <span className="stat-value">{stats.distanceTraveled}</span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default ControlPanel;
