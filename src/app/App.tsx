import { Canvas } from "@react-three/fiber";
import { XR, createXRStore } from "@react-three/xr";
import { useMemo, useState } from "react";
import {
  INITIAL_WORKSPACE,
  cycleTheme,
  getTheme,
  markEnteredVr,
  selectModule,
  type WorkspaceState,
} from "../core/workspace";
import { HubScene } from "../scenes/hub/HubScene";
import { Overlay } from "./Overlay";

const xrStore = createXRStore();

export function App() {
  const [state, setState] = useState<WorkspaceState>(INITIAL_WORKSPACE);
  const [xrSupported, setXrSupported] = useState<boolean | null>(null);
  const theme = useMemo(() => getTheme(state), [state]);

  async function handleEnterVr() {
    const xr = navigator.xr;
    if (!xr) {
      setXrSupported(false);
      return;
    }

    const supported = await xr.isSessionSupported("immersive-vr");
    setXrSupported(supported);
    if (!supported) {
      return;
    }

    await xrStore.enterVR();
    setState((current) => markEnteredVr(current));
  }

  return (
    <div className="app-shell">
      <Overlay
        state={state}
        xrSupported={xrSupported}
        onEnterVr={() => {
          void handleEnterVr();
        }}
        onCycleTheme={() => setState((current) => cycleTheme(current))}
        onSelectModule={(id) => setState((current) => selectModule(current, id))}
      />
      <Canvas camera={{ position: [0, 1.6, 4.2], fov: 60 }}>
        <XR store={xrStore}>
          <HubScene
            theme={theme}
            selectedModule={state.selectedModule}
            onSelectModule={(id) =>
              setState((current) => selectModule(current, id))
            }
          />
        </XR>
      </Canvas>
    </div>
  );
}
