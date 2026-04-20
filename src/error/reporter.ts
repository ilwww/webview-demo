const REPORT_URL = '/api/report'

/** 错误上报（sendBeacon 优先，fetch fallback） */
export function report(data: Record<string, any>): void {
  const payload = JSON.stringify({
    ...data,
    timestamp: Date.now(),
    url: location.href,
    userAgent: navigator.userAgent,
  })

  // 优先使用 sendBeacon（页面卸载时也能发送）
  if (navigator.sendBeacon) {
    const sent = navigator.sendBeacon(REPORT_URL, payload)
    if (sent) return
  }

  // fallback: fetch with keepalive
  fetch(REPORT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // 静默忽略，避免上报失败导致新的错误
  })
}
