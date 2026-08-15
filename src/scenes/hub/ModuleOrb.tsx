import { Text } from "@react-three/drei";
import { useState } from "react";
import type { StudioModule } from "../../core/modules";
import type { Theme } from "../../core/theme";

type ModuleOrbProps = {
  module: StudioModule;
  theme: Theme;
  selected: boolean;
  position: [number, number, number];
  onSelect: (id: string) => void;
};

export function ModuleOrb({
  module,
  theme,
  selected,
  position,
  onSelect,
}: ModuleOrbProps) {
  const [hovered, setHovered] = useState(false);
  const scale = selected || hovered ? 1.12 : 1;

  return (
    <group position={position}>
      <mesh
        scale={scale}
        onClick={() => onSelect(module.id)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        pointerEventsType={{ deny: "grab" }}
      >
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color={selected ? theme.accentAlt : theme.accent}
          emissive={theme.emissive}
          emissiveIntensity={selected ? 1.4 : hovered ? 1 : 0.45}
          roughness={0.25}
          metalness={0.35}
        />
      </mesh>
      <Text
        position={[0, 0.78, 0]}
        fontSize={0.16}
        color="#f8fafc"
        anchorX="center"
        anchorY="middle"
      >
        {module.title}
      </Text>
    </group>
  );
}
