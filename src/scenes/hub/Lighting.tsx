import { useMemo } from "react";
import type { Theme } from "../../core/theme";

type LightingProps = {
  theme: Theme;
};

export function Lighting({ theme }: LightingProps) {
  const accent = useMemo(() => theme.accent, [theme.accent]);
  const accentAlt = useMemo(() => theme.accentAlt, [theme.accentAlt]);

  return (
    <>
      <color attach="background" args={[theme.background]} />
      <fog attach="fog" args={[theme.fog, 8, 28]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 8, 2]} intensity={1.1} color="#f8fafc" />
      <pointLight position={[-3, 2.4, -2]} intensity={8} color={accent} />
      <pointLight position={[3.2, 1.8, 1.6]} intensity={6} color={accentAlt} />
    </>
  );
}
