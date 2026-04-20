import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { initRem } from './adaptive/rem'
import { initKeyboardHandler } from './keyboard'
import { initJSErrorHandler } from './error/jsError'
import { initPromiseErrorHandler } from './error/promiseError'
import { initResourceErrorHandler } from './error/resourceError'
import './App.css'

// 初始化各模块
initRem()
initKeyboardHandler()
initJSErrorHandler()
initPromiseErrorHandler()
initResourceErrorHandler()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
