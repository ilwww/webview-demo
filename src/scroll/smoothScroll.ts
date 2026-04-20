/**
 * 启用平滑滚动（iOS -webkit-overflow-scrolling: touch）
 */
export function enableSmoothScroll(el: HTMLElement): void {
  el.style.overflowY = 'auto'
  ;(el.style as any).webkitOverflowScrolling = 'touch'
}
