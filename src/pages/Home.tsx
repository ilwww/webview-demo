import { Link } from 'react-router-dom'

const modules = [
  { name: 'JSBridge 通信', desc: 'H5 与 Native 双向通信演示', path: '/demo' },
  { name: '页面适配', desc: 'rem 适配 + safe area', path: '/demo' },
  { name: '滚动优化', desc: '滚动卡顿、穿透、fixed 失效', path: '/demo' },
  { name: '键盘适配', desc: '输入框遮挡、底部按钮避让', path: '/demo' },
  { name: '离线包', desc: '离线加载与版本管理', path: '/demo' },
  { name: '性能监控', desc: 'FCP / FPS / 资源加载', path: '/monitor' },
  { name: '错误上报', desc: 'JS 错误 / Promise / 资源错误', path: '/monitor' },
]

function Home() {
  return (
    <div>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>WebView H5 Demo</h2>
      {modules.map((m) => (
        <Link to={m.path} key={m.name} style={{ textDecoration: 'none' }}>
          <div className="card">
            <h3>{m.name}</h3>
            <p>{m.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Home
