import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router";
import Shell from "../components/shell";
import Button from "../elements/button";
import Roulette from "../components/game/roulette";
import { useGame } from "../components/game-provider";
import { menus, menuFor, runPath } from "../lib/game";
import { useLocale } from "../components/locale-provider";
export default function Mission() {
  const go = useNavigate();
  const { game, dispatch, ready } = useGame();
  const { t, menuLabel } = useLocale();
  const active = game.run && game.run.phase !== "results";
  const phaseLabel = {
    kitchen: t("nav.cook"),
    packing: t("nav.pack"),
    delivery: t("nav.drive"),
  }[game.run?.phase];
  return (
    <Shell phase={t("roulette.menuTitle")} step={1}>
      <section className="mission-layout">
        <div className="mission-copy">
          <span className="eyebrow">{t("mission.eyebrow")}</span>
          <h1>
            {t("mission.title")}
            <br />
            <em>{t("mission.titleAccent")}</em>
          </h1>
          <p>{t("mission.description")}</p>
          {active && (
            <div className="resume-card">
              <h2>{t("mission.resumeTitle")}</h2>
              <p>
                {menuLabel(game.run.menuId, menuFor(game.run).name)} ·{" "}
                {t("mission.day", { day: game.day })} · {phaseLabel}
              </p>
              <Button onClick={() => go(runPath(game.run))}>
                {t("mission.resumeButton")} <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          )}
          <button className="back-link" onClick={() => go("/")}>
            <ArrowLeft aria-hidden="true" /> {t("mission.back")}
          </button>
        </div>
        {ready &&
          (active ? (
            <div className="task-card">
              <h2>{t("mission.finishTitle")}</h2>
              <p>{t("mission.finishDescription")}</p>
              <Button onClick={() => go(runPath(game.run))}>
                {t("mission.continue", { phase: phaseLabel })}{" "}
                <ArrowRight aria-hidden="true" />
              </Button>
              <Button
                variant="soft"
                className="mission-cancel"
                onClick={() => dispatch({ type: "CANCEL" })}
              >
                <RotateCcw aria-hidden="true" /> {t("mission.cancel")}
              </Button>
            </div>
          ) : (
            <Roulette
              items={menus}
              title={t("roulette.menuTitle")}
              onPick={(menu) => {
                dispatch({ type: "NEW", menuId: menu.id });
                go("/kitchen");
              }}
            />
          ))}
      </section>
    </Shell>
  );
}
