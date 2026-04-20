/**
 * fixed 定位在 iOS 键盘弹起时失效的 hack 方案
 * 将 fixed 元素改为 absolute，通过监听容器滚动动态更新位置
 * @returns 清理函数
 */
export function fixedToAbsolute(el: HTMLElement, container: HTMLElement): () => void {
  el.style.position = 'absolute'

  const onScroll = () => {
    el.style.top = `${container.scrollTop + container.clientHeight - el.offsetHeight}px`
  }

  container.addEventListener('scroll', onScroll)
  onScroll()

  return () => {
    container.removeEventListener('scroll', onScroll)
  }
}
