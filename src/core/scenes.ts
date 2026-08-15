export type SceneId = "hub";

export type SceneDefinition = {
  id: SceneId;
  title: string;
  summary: string;
};

export const SCENES: SceneDefinition[] = [
  {
    id: "hub",
    title: "工作室大厅",
    summary: "独立开发入口：在这里切换主题、进入 VR，并继续扩展新场景。",
  },
];

export function getScene(id: SceneId): SceneDefinition {
  const scene = SCENES.find((item) => item.id === id);
  if (!scene) {
    throw new Error(`Unknown scene: ${id}`);
  }
  return scene;
}
