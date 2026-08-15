import { STUDIO_MODULES } from "../core/modules";
import { THEMES } from "../core/theme";
import type { WorkspaceState } from "../core/workspace";
import { describeWorkspace } from "../core/workspace";

type OverlayProps = {
  state: WorkspaceState;
  xrSupported: boolean | null;
  onEnterVr: () => void;
  onCycleTheme: () => void;
  onSelectModule: (id: string) => void;
};

export function Overlay({
  state,
  xrSupported,
  onEnterVr,
  onCycleTheme,
  onSelectModule,
}: OverlayProps) {
  const theme = THEMES[state.themeId];
  const selected = STUDIO_MODULES.find((item) => item.id === state.selectedModule);

  return (
    <div className="overlay">
      <header className="panel brand">
        <p className="eyebrow">--VR--</p>
        <h1>VR Workspace</h1>
        <p className="status" data-testid="workspace-status">
          {describeWorkspace(state)}
        </p>
      </header>

      <section className="panel actions">
        <button
          type="button"
          className="primary"
          data-testid="enter-vr"
          onClick={onEnterVr}
        >
          进入 VR
        </button>
        <button type="button" onClick={onCycleTheme} data-testid="cycle-theme">
          切换主题 · {theme.label}
        </button>
        {xrSupported === false ? (
          <p className="hint">当前浏览器没有 WebXR，可先用桌面预览继续开发。</p>
        ) : (
          <p className="hint">桌面可预览场景；头显浏览器可进入沉浸模式。</p>
        )}
      </section>

      <section className="panel modules">
        <h2>开发模块</h2>
        <ul>
          {STUDIO_MODULES.map((module) => (
            <li key={module.id}>
              <button
                type="button"
                className={state.selectedModule === module.id ? "selected" : ""}
                data-testid={`module-${module.id}`}
                onClick={() => onSelectModule(module.id)}
              >
                <strong>{module.title}</strong>
                <span>{module.hint}</span>
              </button>
            </li>
          ))}
        </ul>
        {selected ? (
          <p className="hint" data-testid="selected-module-hint">
            当前：{selected.title} — {selected.hint}
          </p>
        ) : null}
      </section>
    </div>
  );
}
