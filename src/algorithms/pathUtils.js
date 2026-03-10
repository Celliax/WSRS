/**
 * 창고 로봇 경로 유틸리티
 */

import { aStar } from './aStar';

/**
 * 이동 불가 셀 반환 (장애물 + 대상 제외한 다른 아이템)
 * 아이템은 이동을 막음 - 로봇은 미수거 아이템을 통과할 수 없음
 */
function getBlockedForItem(obstacles, items, excludeItem) {
  const blocked = new Set(obstacles);
  for (const item of items) {
    if (excludeItem && item.x === excludeItem.x && item.y === excludeItem.y) continue;
    blocked.add(`${item.x},${item.y}`);
  }
  return blocked;
}

/**
 * 로봇 위치에서 가장 가까운 아이템 찾기
 * @param {Object} robotPos - 로봇 위치 {x, y}
 * @param {Array} items - {x, y, type} 배열
 * @param {number} gridSize - 그리드 크기
 * @param {Set} obstacles - 장애물 위치
 * @returns {Object|null} 가장 가까운 아이템 {x, y, type} 또는 null
 */
export function findNearestItem(robotPos, items, gridSize, obstacles) {
  if (items.length === 0) return null;

  let nearest = null;
  let shortestPathLength = Infinity;

  for (const item of items) {
    const blocked = getBlockedForItem(obstacles, items, item);
    const path = aStar(robotPos, { x: item.x, y: item.y }, gridSize, blocked);
    if (path.length < shortestPathLength && path.length >= 0) {
      shortestPathLength = path.length;
      nearest = item;
    }
  }

  return nearest;
}

/**
 * 로봇 → 아이템 → 정렬 존 전체 경로 반환
 * @param {Object} from - 출발 위치
 * @param {Object} itemPos - 아이템 위치
 * @param {Object} zonePos - 정렬 존 위치
 * @param {number} gridSize - 그리드 크기
 * @param {Set} obstacles - 장애물
 * @param {Array} items - 전체 아이템 (대상 아이템으로 가는 경로 계산 시 다른 아이템 차단용)
 * @returns {Object} { toItemPath, toZonePath, fullPath }
 */
export function getFullPath(from, itemPos, zonePos, gridSize, obstacles, items = []) {
  const blockedToItem = getBlockedForItem(obstacles, items, itemPos);
  const toItemPath = aStar(from, itemPos, gridSize, blockedToItem);

  // 존으로: 아이템 수거 완료, 그리드에 남은 다른 아이템 차단
  const blockedToZone = getBlockedForItem(obstacles, items, itemPos);
  const toZonePath = aStar(itemPos, zonePos, gridSize, blockedToZone);

  return {
    toItemPath,
    toZonePath,
    fullPath: [...toItemPath, ...toZonePath],
  };
}
