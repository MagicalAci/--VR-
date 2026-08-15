import { act, type ComponentProps } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { INITIAL_WORKSPACE, selectModule } from "../core/workspace";
import { Overlay } from "./Overlay";

const mounted: Array<{ root: ReturnType<typeof createRoot>; node: HTMLElement }> =
  [];

function renderOverlay(props: Partial<ComponentProps<typeof Overlay>> = {}) {
  const node = document.createElement("div");
  document.body.appendChild(node);
  const root = createRoot(node);
  mounted.push({ root, node });

  const onEnterVr = props.onEnterVr ?? vi.fn();
  const onCycleTheme = props.onCycleTheme ?? vi.fn();
  const onSelectModule = props.onSelectModule ?? vi.fn();

  flushSync(() => {
    root.render(
      <Overlay
        state={props.state ?? INITIAL_WORKSPACE}
        xrSupported={props.xrSupported ?? null}
        onEnterVr={onEnterVr}
        onCycleTheme={onCycleTheme}
        onSelectModule={onSelectModule}
      />,
    );
  });

  return { node, onEnterVr, onCycleTheme, onSelectModule };
}

afterEach(() => {
  flushSync(() => {
    for (const item of mounted) {
      item.root.unmount();
    }
  });
  for (const item of mounted) {
    item.node.remove();
  }
  mounted.length = 0;
});

describe("Overlay", () => {
  it("shows the workspace status and lets the user pick a module", () => {
    const { node, onSelectModule } = renderOverlay();

    expect(node.querySelector("[data-testid='workspace-status']")?.textContent).toBe(
      "工作室大厅 · 极光 · 未选择",
    );

    act(() => {
      node.querySelector<HTMLButtonElement>("[data-testid='module-scene']")?.click();
    });

    expect(onSelectModule).toHaveBeenCalledWith("scene");
  });

  it("requests VR entry and theme cycling from the toolbar", () => {
    const { node, onEnterVr, onCycleTheme } = renderOverlay({
      state: selectModule(INITIAL_WORKSPACE, "system"),
    });

    act(() => {
      node.querySelector<HTMLButtonElement>("[data-testid='enter-vr']")?.click();
      node.querySelector<HTMLButtonElement>("[data-testid='cycle-theme']")?.click();
    });

    expect(onEnterVr).toHaveBeenCalledTimes(1);
    expect(onCycleTheme).toHaveBeenCalledTimes(1);
    expect(
      node.querySelector("[data-testid='selected-module-hint']")?.textContent,
    ).toContain("系统");
  });
});
