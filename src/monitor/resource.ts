export interface ResourceTiming {
  name: string
  duration: number
  type: string
}

/** 获取所有资源加载时间 */
export function getResourceTimings(): ResourceTiming[] {
  return (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).map((e) => ({
    name: e.name,
    duration: Math.round(e.duration * 100) / 100,
    type: e.initiatorType,
  }))
}
