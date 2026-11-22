import { renderScene, type Camera, type SceneId, type SceneSchool, type PresencePerson } from "@/lib/world/scene";
import SceneLive from "./SceneLive";

/**
 * A scene rendered on the server as inline SVG. Nothing in it hydrates; one
 * small client island (SceneLive) pauses animation offscreen, handles place
 * selection and the Reading Room discovery.
 */
export default function SceneStage({
  scene,
  label,
  camera,
  fit,
  align,
  schools,
  lit,
  interactive = true,
  people,
  className,
  style,
  pan,
  discovery,
}: {
  scene: SceneId;
  label: string;
  camera?: Camera;
  fit?: "meet" | "slice";
  align?: "xMinYMid" | "xMidYMid" | "xMaxYMid";
  schools?: SceneSchool[];
  lit?: Record<string, number>;
  interactive?: boolean;
  people?: PresencePerson[];
  className?: string;
  style?: React.CSSProperties;
  /** On narrow screens, let the scene pan sideways at this minimum width. */
  pan?: number;
  discovery?: { note: string; signed: string; where: string };
}) {
  const svg = renderScene(scene, { camera, fit, align, label, schools, lit, interactive, people });
  return (
    <SceneLive className={["scene", className].filter(Boolean).join(" ")} style={style} pan={pan} svg={svg} discovery={discovery} />
  );
}
