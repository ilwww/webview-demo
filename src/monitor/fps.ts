type FPSCallback = (fps: number) => void

/**
 * 启动 FPS 监控
 * @param cb 每秒回调当前帧数
 * @returns 停止监控的清理函数
 */
export function startFPSMonitor(cb: FPSCallback): () => void {
  let frame = 0
  let last = performance.now()
  let rafId = 0

  function loop() {
    frame++
    const now = performance.now()
    if (now - last >= 1000) {
      cb(frame)
      frame = 0
      last = now
    }
    rafId = requestAnimationFrame(loop)
  }

  rafId = requestAnimationFrame(loop)
  return () => cancelAnimationFrame(rafId)
}
