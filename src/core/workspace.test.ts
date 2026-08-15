import { describe, expect, it } from "vitest";
import {
  INITIAL_WORKSPACE,
  cycleTheme,
  describeWorkspace,
  markEnteredVr,
  selectModule,
} from "./workspace";

describe("workspace state", () => {
  it("starts in the hub with the aurora theme", () => {
    expect(INITIAL_WORKSPACE.sceneId).toBe("hub");
    expect(INITIAL_WORKSPACE.themeId).toBe("aurora");
    expect(INITIAL_WORKSPACE.selectedModule).toBeNull();
    expect(describeWorkspace(INITIAL_WORKSPACE)).toBe(
      "工作室大厅 · 极光 · 未选择",
    );
  });

  it("cycles themes and records a selected module", () => {
    const themed = cycleTheme(INITIAL_WORKSPACE);
    const selected = selectModule(themed, "scene");

    expect(themed.themeId).toBe("ember");
    expect(selected.selectedModule).toBe("scene");
    expect(describeWorkspace(selected)).toBe("工作室大厅 · 余烬 · scene");
  });

  it("marks an immersive VR session as entered", () => {
    expect(markEnteredVr(INITIAL_WORKSPACE).enteredVr).toBe(true);
  });
});
