export type ThemeId = "aurora" | "ember" | "ion";

export type Theme = {
  id: ThemeId;
  label: string;
  background: string;
  fog: string;
  accent: string;
  accentAlt: string;
  floor: string;
  emissive: string;
};

export const THEMES: Record<ThemeId, Theme> = {
  aurora: {
    id: "aurora",
    label: "极光",
    background: "#070b16",
    fog: "#0b1224",
    accent: "#7dd3fc",
    accentAlt: "#c4b5fd",
    floor: "#111827",
    emissive: "#38bdf8",
  },
  ember: {
    id: "ember",
    label: "余烬",
    background: "#140806",
    fog: "#1c0d0a",
    accent: "#fb923c",
    accentAlt: "#f472b6",
    floor: "#1f1210",
    emissive: "#f97316",
  },
  ion: {
    id: "ion",
    label: "离子",
    background: "#06110f",
    fog: "#0a1a16",
    accent: "#34d399",
    accentAlt: "#67e8f9",
    floor: "#0f1f1b",
    emissive: "#10b981",
  },
};

export const THEME_ORDER: ThemeId[] = ["aurora", "ember", "ion"];

export function nextThemeId(current: ThemeId): ThemeId {
  const index = THEME_ORDER.indexOf(current);
  return THEME_ORDER[(index + 1) % THEME_ORDER.length];
}
