const BASE_SIZE = 37.5

/** 根据屏幕宽度设置根字号 */
export function setRem(): void {
  const scale = document.documentElement.clientWidth / 375
  document.documentElement.style.fontSize = BASE_SIZE * scale + 'px'
}

/** 初始化 rem 适配，并监听 resize */
export function initRem(): void {
  setRem()
  window.addEventListener('resize', setRem)
}
