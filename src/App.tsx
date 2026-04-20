import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Demo from './pages/Demo'
import Monitor from './pages/Monitor'

function App() {
  return (
    <div className="app">
      <nav className="app-nav">
        <Link to="/">首页</Link>
        <Link to="/demo">演示</Link>
        <Link to="/monitor">监控</Link>
      </nav>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/monitor" element={<Monitor />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
