import type { BridgeMessage } from './core'

/** Mock 数据表 */
const mockData: Record<string, any> = {
  getUserInfo: { id: 1, name: 'MockUser', avatar: 'https://via.placeholder.com/64' },
  getDeviceInfo: { platform: 'browser', version: '1.0.0', os: 'unknown' },
  getLocation: { lat: 39.9042, lng: 116.4074, city: 'Beijing' },
  scanQRCode: { result: 'https://example.com/mock-qr' },
  share: { success: true },
}

/**
 * 浏览器环境降级处理
 * 延迟 100ms 模拟异步回调
 */
export function handleMock(message: BridgeMessage): void {
  const data = mockData[message.method] ?? { error: `unknown method: ${message.method}` }
  console.log(`[Bridge Mock] ${message.method}`, message.params, '→', data)
  setTimeout(() => {
    ;(window as any).__bridgeCallback?.(message.callbackId, data)
  }, 100)
}
