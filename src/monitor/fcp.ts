/** 获取首屏渲染时间（FCP） */
export function getFCP(): number | null {
  const entries = performance.getEntriesByName('first-contentful-paint')
  if (entries.length > 0) {
    return entries[0].startTime
  }
  return null
}
