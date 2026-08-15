# VR Workspace

独立的 WebXR App 开发工作区。默认场景是工作室大厅：桌面可预览，头显浏览器可进入 VR，后续场景和交互都可以按模块继续加。

## 本地开发

```bash
npm ci
npm run dev
```

浏览器打开 `http://localhost:5173`。

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器（`0.0.0.0:5173`） |
| `npm run test` | 运行单元测试 |
| `npm run lint` | ESLint |
| `npm run build` | 类型检查并生产构建 |

## 目录

```
src/
  app/        # 外壳、HUD、WebXR 入口
  core/       # 主题、场景注册、工作区状态
  scenes/     # 可独立扩展的 VR 场景
```

新增功能时优先：

1. 在 `src/core` 放可测试的状态与注册表
2. 在 `src/scenes` 增加场景，不要把逻辑堆进 `App.tsx`
3. 用 `npm run test` 覆盖状态变化和 HUD 操作

## VR

- 桌面：直接预览 3D 大厅，点击模块球或左侧列表即可切换当前模块
- 头显：用头显浏览器打开同一地址，点「进入 VR」
- WebXR 需要安全上下文；真机调试时可用 HTTPS 或局域网访问
