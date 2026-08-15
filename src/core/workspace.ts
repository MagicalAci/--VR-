import { getScene, type SceneId } from "./scenes";
import { THEMES, nextThemeId, type Theme, type ThemeId } from "./theme";

export type WorkspaceState = {
  sceneId: SceneId;
  themeId: ThemeId;
  enteredVr: boolean;
  selectedModule: string | null;
};

export const INITIAL_WORKSPACE: WorkspaceState = {
  sceneId: "hub",
  themeId: "aurora",
  enteredVr: false,
  selectedModule: null,
};

export function getTheme(state: WorkspaceState): Theme {
  return THEMES[state.themeId];
}

export function cycleTheme(state: WorkspaceState): WorkspaceState {
  return { ...state, themeId: nextThemeId(state.themeId) };
}

export function selectModule(
  state: WorkspaceState,
  moduleId: string | null,
): WorkspaceState {
  return { ...state, selectedModule: moduleId };
}

export function markEnteredVr(state: WorkspaceState): WorkspaceState {
  return { ...state, enteredVr: true };
}

export function describeWorkspace(state: WorkspaceState): string {
  const scene = getScene(state.sceneId);
  const theme = getTheme(state);
  const moduleLabel = state.selectedModule ?? "未选择";
  return `${scene.title} · ${theme.label} · ${moduleLabel}`;
}
