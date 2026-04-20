const OFFLINE_PREFIX = '__offline_'

/** 保存离线资源 */
export function saveResource(key: string, content: string): void {
  localStorage.setItem(OFFLINE_PREFIX + key, content)
}

/** 获取离线资源 */
export function getResource(key: string): string | null {
  return localStorage.getItem(OFFLINE_PREFIX + key)
}

/** 获取本地存储的版本号 */
export function getVersion(): string | null {
  return localStorage.getItem(OFFLINE_PREFIX + 'version')
}

/** 设置本地版本号 */
export function setVersion(v: string): void {
  localStorage.setItem(OFFLINE_PREFIX + 'version', v)
}
