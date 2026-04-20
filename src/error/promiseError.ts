import { report } from './reporter'

/** 初始化 Promise 未处理拒绝捕获 */
export function initPromiseErrorHandler(): void {
  window.addEventListener('unhandledrejection', (e) => {
    report({
      type: 'promise_error',
      message: e.reason?.message ?? String(e.reason),
      stack: e.reason?.stack ?? '',
    })
  })
}
