import { Grid } from "@react-three/drei";
import type { Theme } from "../../core/theme";

type FloorProps = {
  theme: Theme;
};

export function Floor({ theme }: FloorProps) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial
          color={theme.floor}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>
      <Grid
        position={[0, 0.01, 0]}
        args={[16, 16]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor={theme.accent}
        sectionSize={2}
        sectionThickness={1.1}
        sectionColor={theme.accentAlt}
        fadeDistance={14}
        fadeStrength={1.4}
        infiniteGrid
      />
    </group>
  );
}
