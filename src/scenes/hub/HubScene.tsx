import { Text } from "@react-three/drei";
import { STUDIO_MODULES } from "../../core/modules";
import type { Theme } from "../../core/theme";
import { Floor } from "./Floor";
import { Lighting } from "./Lighting";
import { ModuleOrb } from "./ModuleOrb";

const ORB_POSITIONS: Array<[number, number, number]> = [
  [-1.8, 1.15, -2.1],
  [0, 1.35, -2.4],
  [1.8, 1.15, -2.1],
];

type HubSceneProps = {
  theme: Theme;
  selectedModule: string | null;
  onSelectModule: (id: string) => void;
};

export function HubScene({
  theme,
  selectedModule,
  onSelectModule,
}: HubSceneProps) {
  return (
    <>
      <Lighting theme={theme} />
      <Floor theme={theme} />
      <Text
        position={[0, 2.35, -2.6]}
        fontSize={0.28}
        color="#f8fafc"
        anchorX="center"
        anchorY="middle"
      >
        VR Workspace
      </Text>
      <Text
        position={[0, 2.02, -2.55]}
        fontSize={0.12}
        color={theme.accent}
        anchorX="center"
        anchorY="middle"
      >
        独立 App 开发入口
      </Text>
      {STUDIO_MODULES.map((module, index) => (
        <ModuleOrb
          key={module.id}
          module={module}
          theme={theme}
          selected={selectedModule === module.id}
          position={ORB_POSITIONS[index]}
          onSelect={onSelectModule}
        />
      ))}
    </>
  );
}
