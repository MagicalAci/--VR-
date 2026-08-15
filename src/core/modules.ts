export type StudioModule = {
  id: string;
  title: string;
  hint: string;
};

export const STUDIO_MODULES: StudioModule[] = [
  {
    id: "scene",
    title: "场景",
    hint: "在 src/scenes 下新增独立场景",
  },
  {
    id: "interaction",
    title: "交互",
    hint: "手柄、凝视与桌面点击共用同一套事件",
  },
  {
    id: "system",
    title: "系统",
    hint: "主题、状态与测试都放在 src/core",
  },
];
