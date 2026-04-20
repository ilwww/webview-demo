# WebView H5 Demo

一个基于 **Vite + React + TypeScript** 的 WebView H5 演示项目，覆盖移动端 H5 常见能力：

- JSBridge（H5 ↔ Native 双向通信）
- 页面适配（rem + safe area）
- 滚动优化（滚动穿透 / fixed 问题）
- 离线包加载（版本与缓存策略）
- 键盘适配（输入框遮挡处理）
- 性能监控（FCP / FPS / 资源耗时）
- 错误上报（JS / Promise / 资源错误）

## 技术栈

- Vite 5
- React 18
- TypeScript 5
- React Router 6
- ESLint 9 (Flat Config)

## 项目结构

```text
src/
├── bridge/        # JSBridge
├── adaptive/      # 页面适配
├── scroll/        # 滚动优化
├── offline/       # 离线包
├── keyboard/      # 键盘处理
├── monitor/       # 性能监控
├── error/         # 错误上报
├── pages/         # 页面
└── utils/         # 工具函数
```

## 快速开始

```bash
npm install
npm run dev
```

默认开发地址：`http://localhost:3000`

## 可用命令

```bash
npm run dev      # 启动开发服务
npm run build    # 类型检查 + 生产打包
npm run preview  # 预览构建产物
npm run lint     # 代码规范检查
```

## 开发说明

1. 浏览器环境下 JSBridge 会自动降级到 `src/bridge/mock.ts`。
2. 错误上报默认发送到 `/api/report`，可按后端接口调整。
3. 离线资源加载策略为：`离线包版本命中 > 本地缓存 > 线上拉取`。
# webview-demo
