import { getResource, getVersion, setVersion, saveResource } from './storage'
import versionJson from './version.json'

/**
 * 加载资源（优先级：离线包 > 本地缓存 > 线上资源）
 * @param key 资源标识
 * @param remoteUrl 远程资源地址
 */
export async function loadResource(key: string, remoteUrl: string): Promise<string> {
  // 1. 离线包版本匹配，优先使用本地缓存
  const localVersion = getVersion()
  if (localVersion === versionJson.version) {
    const cached = getResource(key)
    if (cached) return cached
  }

  // 2. 从远程加载
  try {
    const res = await fetch(remoteUrl)
    const text = await res.text()
    saveResource(key, text)
    setVersion(versionJson.version)
    return text
  } catch {
    // 3. 远程失败，降级到本地缓存
    const cached = getResource(key)
    if (cached) return cached
    throw new Error(`Resource unavailable: ${key}`)
  }
}
