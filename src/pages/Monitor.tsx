import { useState, useEffect } from 'react'
import { getFCP } from '../monitor/fcp'
import { startFPSMonitor } from '../monitor/fps'
import { getResourceTimings, type ResourceTiming } from '../monitor/resource'

function Monitor() {
  const [fcp, setFcp] = useState<number | null>(null)
  const [fps, setFps] = useState<number>(0)
  const [resources, setResources] = useState<ResourceTiming[]>([])

  useEffect(() => {
    // FCP — 延迟获取，等待浏览器绘制
    const fcpTimer = setTimeout(() => {
      setFcp(getFCP())
    }, 1000)

    // FPS 监控
    const stopFPS = startFPSMonitor((currentFps) => {
      setFps(currentFps)
    })

    // 资源加载时间
    setResources(getResourceTimings())

    return () => {
      clearTimeout(fcpTimer)
      stopFPS()
    }
  }, [])

  return (
    <div>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>性能监控</h2>

      {/* 核心指标 */}
      <div className="card">
        <h3>核心指标</h3>
        <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
          <div style={{ flex: 1, textAlign: 'center', padding: 12, background: '#f6f8fa', borderRadius: 8 }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#1677ff' }}>
              {fcp !== null ? `${Math.round(fcp)}ms` : '--'}
            </div>
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>FCP</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: 12, background: '#f6f8fa', borderRadius: 8 }}>
            <div style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: fps >= 50 ? '#52c41a' : fps >= 30 ? '#faad14' : '#ff4d4f',
            }}>
              {fps}
            </div>
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>FPS</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: 12, background: '#f6f8fa', borderRadius: 8 }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#722ed1' }}>
              {resources.length}
            </div>
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>Resources</div>
          </div>
        </div>
      </div>

      {/* 资源加载详情 */}
      <div className="card">
        <h3>资源加载详情</h3>
        <div style={{ marginTop: 8, maxHeight: 300, overflow: 'auto' }}>
          {resources.length === 0 ? (
            <p style={{ color: '#999' }}>暂无数据</p>
          ) : (
            resources.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: '8px 0',
                  borderBottom: '1px solid #f0f0f0',
                  fontSize: 13,
                }}
              >
                <div style={{ color: '#333', wordBreak: 'break-all' }}>
                  [{r.type}] {r.name.split('/').pop()}
                </div>
                <div style={{ color: '#999', marginTop: 2 }}>{r.duration}ms</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 错误上报说明 */}
      <div className="card">
        <h3>错误上报</h3>
        <p style={{ lineHeight: 1.8 }}>
          已全局注册 3 类错误捕获：<br />
          - JS 运行时错误 (window.onerror)<br />
          - Promise 未处理拒绝 (unhandledrejection)<br />
          - 资源加载错误 (IMG/SCRIPT/LINK)<br />
          上报方式：sendBeacon + fetch fallback
        </p>
      </div>
    </div>
  )
}

export default Monitor
