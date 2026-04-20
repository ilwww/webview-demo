import { genId } from '../utils'

/** Bridge 协议消息结构 */
export interface BridgeMessage {
  method: string
  params: Record<string, any>
  callbackId: string
}

/** 回调注册表 */
const callbacks: Record<string, (data: any) => void> = {}

/** 生成唯一 callbackId */
function genCallbackId(): string {
  return `cb_${genId()}`
}

/** 检测是否在 Native 环境 */
function isNativeEnv(): boolean {
  return !!(
    (window as any).webkit?.messageHandlers?.nativeBridge ||
    (window as any).NativeBridge?.postMessage
  )
}

/** 发送消息到 Native */
function sendToNative(message: BridgeMessage): void {
  // iOS: WKWebView
  if ((window as any).webkit?.messageHandlers?.nativeBridge) {
    ;(window as any).webkit.messageHandlers.nativeBridge.postMessage(message)
    return
  }
  // Android: JavascriptInterface
  if ((window as any).NativeBridge?.postMessage) {
    ;(window as any).NativeBridge.postMessage(JSON.stringify(message))
    return
  }
  // 降级到 mock
  import('./mock').then((m) => m.handleMock(message))
}

/**
 * H5 → Native 调用（Promise 化）
 * @param method 调用方法名
 * @param params 参数
 */
export function call<T = any>(method: string, params: Record<string, any> = {}): Promise<T> {
  return new Promise((resolve) => {
    const callbackId = genCallbackId()
    callbacks[callbackId] = (data: T) => {
      resolve(data)
      delete callbacks[callbackId] // 防止内存泄漏
    }
    sendToNative({ method, params, callbackId })
  })
}

/** Native → H5 回调（挂载到全局） */
;(window as any).__bridgeCallback = (callbackId: string, data: any) => {
  callbacks[callbackId]?.(data)
  delete callbacks[callbackId]
}

/** 是否为 Native 环境 */
export { isNativeEnv }
