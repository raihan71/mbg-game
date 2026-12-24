import { Component, lazy, Suspense, useEffect, useState } from "react";
import { useLocale } from "../locale-provider";
const Renderer = lazy(() => import("./renderer"));

function Unavailable() {
  const { t } = useLocale();
  return (
    <div className="canvas-message" role="status">
      {t("stage.webgl")}
    </div>
  );
}
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Unavailable /> : this.props.children;
  }
}
export default function Stage({ children, label, decorative = false }) {
  const { t } = useLocale();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <div className="game-canvas" aria-label={label} role="group">
      <SceneBoundary>
        <Suspense
          fallback={
            <div className="canvas-message">{t("stage.preparing")}</div>
          }
        >
          {mounted && (
            <Renderer decorative={decorative} fallback={<Unavailable />}>
              {children}
            </Renderer>
          )}
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
