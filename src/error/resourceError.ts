import { report } from './reporter'

/** 初始化资源加载错误捕获（IMG / SCRIPT / LINK） */
export function initResourceErrorHandler(): void {
  window.addEventListener(
    'error',
    (e) => {
      const target = e.target as HTMLElement
      if (target?.tagName && ['IMG', 'SCRIPT', 'LINK'].includes(target.tagName)) {
        report({
          type: 'resource_error',
          tagName: target.tagName,
          source:
            (target as HTMLImageElement).src ||
            (target as HTMLLinkElement).href ||
            '',
        })
      }
    },
    true, // 捕获阶段监听
  )
}
