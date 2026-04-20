let scrollTop = 0

/**
 * 锁定页面滚动（弹层场景防止滚动穿透）
 */
export function lockScroll(): void {
  scrollTop = document.scrollingElement?.scrollTop ?? 0
  document.body.style.position = 'fixed'
  document.body.style.top = `-${scrollTop}px`
  document.body.style.width = '100%'
}

/**
 * 解锁页面滚动，恢复到锁定前的滚动位置
 */
export function unlockScroll(): void {
  document.body.style.position = ''
  document.body.style.top = ''
  document.body.style.width = ''
  document.scrollingElement?.scrollTo(0, scrollTop)
}
