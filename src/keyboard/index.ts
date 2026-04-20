let originalHeight = window.innerHeight

/**
 * 初始化键盘监听
 * 通过 resize 事件检测键盘弹起/收起，设置 body data 属性
 */
export function initKeyboardHandler(): void {
  originalHeight = window.innerHeight

  window.addEventListener('resize', () => {
    const currentHeight = window.innerHeight
    const isKeyboardOpen = currentHeight < originalHeight * 0.75
    document.body.dataset.keyboardOpen = isKeyboardOpen ? 'true' : 'false'
  })
}

/**
 * 将输入框滚动到可视区域中心
 * 延迟 300ms 等待键盘动画完成
 */
export function scrollInputIntoView(input: HTMLElement): void {
  setTimeout(() => {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, 300)
}

/**
 * 底部按钮避让键盘
 * @returns 清理函数
 */
export function avoidKeyboard(el: HTMLElement): () => void {
  const original = el.style.bottom

  const handler = () => {
    const diff = originalHeight - window.innerHeight
    if (diff > 100) {
      el.style.bottom = `${diff}px`
    } else {
      el.style.bottom = original
    }
  }

  window.addEventListener('resize', handler)
  return () => window.removeEventListener('resize', handler)
}
