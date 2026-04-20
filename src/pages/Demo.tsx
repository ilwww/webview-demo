import { useState, useRef } from 'react'
import { bridge } from '../bridge'
import { lockScroll, unlockScroll } from '../scroll/scrollLock'
import { scrollInputIntoView } from '../keyboard'

function Demo() {
  const [bridgeResult, setBridgeResult] = useState<string>('')
  const [showModal, setShowModal] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // --- JSBridge 演示 ---
  const handleBridgeCall = async (method: string) => {
    const data = await bridge.call(method, { id: 1 })
    setBridgeResult(JSON.stringify(data, null, 2))
  }

  // --- 弹层演示 ---
  const openModal = () => {
    lockScroll()
    setShowModal(true)
  }
  const closeModal = () => {
    unlockScroll()
    setShowModal(false)
  }

  // --- 键盘演示 ---
  const handleInputFocus = () => {
    if (inputRef.current) {
      scrollInputIntoView(inputRef.current)
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>功能演示</h2>

      {/* JSBridge */}
      <div className="card">
        <h3>JSBridge 通信</h3>
        <p style={{ marginBottom: 8 }}>点击按钮调用 Bridge（浏览器中自动 Mock）</p>
        <button className="btn" onClick={() => handleBridgeCall('getUserInfo')}>getUserInfo</button>
        <button className="btn" onClick={() => handleBridgeCall('getDeviceInfo')}>getDeviceInfo</button>
        <button className="btn" onClick={() => handleBridgeCall('getLocation')}>getLocation</button>
        {bridgeResult && (
          <pre style={{
            marginTop: 12,
            padding: 12,
            background: '#f0f0f0',
            borderRadius: 6,
            fontSize: 13,
            overflow: 'auto',
          }}>
            {bridgeResult}
          </pre>
        )}
      </div>

      {/* 滚动穿透 */}
      <div className="card">
        <h3>滚动穿透测试</h3>
        <p style={{ marginBottom: 8 }}>打开弹层后，背景页面不应滚动</p>
        <button className="btn" onClick={openModal}>打开弹层</button>
      </div>

      {/* 键盘适配 */}
      <div className="card">
        <h3>键盘适配测试</h3>
        <p style={{ marginBottom: 8 }}>聚焦输入框后，输入框应滚动到可视区域</p>
        <input
          ref={inputRef}
          type="text"
          placeholder="点击输入..."
          onFocus={handleInputFocus}
          style={{
            width: '100%',
            padding: '10px 12px',
            border: '1px solid #ddd',
            borderRadius: 6,
            fontSize: 14,
            outline: 'none',
          }}
        />
      </div>

      {/* 占位内容使页面可滚动 */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="card" key={i}>
          <h3>占位内容 {i + 1}</h3>
          <p>用于测试滚动行为的占位区域</p>
        </div>
      ))}

      {/* 弹层 */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 12,
              padding: 24,
              width: '80%',
              maxHeight: '60vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: 12 }}>弹层内容</h3>
            <p>尝试滚动背景页面 — 应该被锁定</p>
            {Array.from({ length: 10 }).map((_, i) => (
              <p key={i} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                弹层内滚动项 {i + 1}
              </p>
            ))}
            <button className="btn" onClick={closeModal} style={{ marginTop: 12 }}>关闭</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Demo
