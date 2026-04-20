import { report } from './reporter'

/** 初始化 JS 运行时错误捕获 */
export function initJSErrorHandler(): void {
  window.onerror = (msg, url, line, col, error) => {
    report({
      type: 'js_error',
      message: String(msg),
      source: url ?? '',
      line: line ?? 0,
      col: col ?? 0,
      stack: error?.stack ?? '',
    })
  }
}
