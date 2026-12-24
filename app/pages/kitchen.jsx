import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import Shell from "../components/shell";
import Button from "../elements/button";
import Stage from "../components/game/stage";
import { useGame } from "../components/game-provider";
import { foods, menuFor } from "../lib/game";
import { sound, stopSound } from "../lib/audio";
import ModelImage from "../components/model-image";
import { stations } from "../lib/kitchen";
const KitchenScene = lazy(() => import("../components/game/kitchen-scene"));
import { useGameInput, holdKey } from "../components/game/input";
import { useLocale } from "../components/locale-provider";

export default function Kitchen() {
  const go = useNavigate();
  const keys = useGameInput();
  const { game, dispatch } = useGame();
  const { t, foodLabel, menuLabel, stationLabel } = useLocale();
  const run = game.run;
  const menu = menuFor(run);
  const stage = run.stage;
  const safety = Math.max(0, 100 - run.mistakes * 5);
  const [command, setCommand] = useState(null);
  const [busy, setBusy] = useState(false);
  const [atCrate, setAtCrate] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notice, setNotice] = useState(t("kitchen.startNotice"));
  const lock = useRef(false);
  useEffect(() => {
    if (!busy || stage === 0 || progress <= 0) return;
    const cue = stage === 1 ? "chop" : stage === 2 ? "cook" : "pack";
    if (stage === 2) sound("pots");
    sound(cue);
    const timer = setInterval(() => sound(cue), stage === 2 ? 430 : 350);
    return () => {
      clearInterval(timer);
      stopSound(cue);
      stopSound("pots");
    };
  }, [busy, stage, progress > 0]);
  function visit(index) {
    if (lock.current || index !== stage || stage === 4) return;
    lock.current = true;
    sound("select");
    setBusy(true);
    setProgress(0);
    setCommand({ id: stations[index].id });
    setNotice(
      t("kitchen.onWay", {
        station: stationLabel(
          stations[index].id,
          stations[index].label,
        ).toLowerCase(),
      }),
    );
  }
  function chooseIngredient(id) {
    if (run.selected.includes(id)) return;
    const correct = menu.ingredients.includes(id);
    dispatch({ type: "INGREDIENT", id });
    sound(correct ? "select" : "error");
    setNotice(
      correct
        ? t("kitchen.ingredientAdded", {
            food: foodLabel(id, foods[id].name),
          })
        : t("kitchen.ingredientWrong", {
            food: foodLabel(id, foods[id].name),
          }),
    );
  }
  function inspect() {
    dispatch({ type: "STATION", stage: 0 });
    setAtCrate(false);
    sound("success");
    setNotice(t("kitchen.checked"));
  }
  const titles = [0, 1, 2, 3, 4].map((index) => t(`kitchen.titles.${index}`));
  return (
    <Shell phase={t("kitchen.phase")} step={2}>
      <div className="game-heading">
        <div>
          <span className="eyebrow">{t("kitchen.eyebrow")}</span>
          <h1>
            {t("kitchen.title")} <em>{t("kitchen.titleAccent")}</em>
          </h1>
        </div>
        <div className="hud-chip">
          <span>{t("kitchen.accuracy")}</span>
          <b>{safety}%</b>
        </div>
      </div>
      <section className="modern-game-layout">
        <div className="scene-card kitchen-board">
          <div className="scene-topline">
            <span>
              <i className="live-dot" /> {t("kitchen.morning")}
            </span>
            <b>{t("kitchen.mealsTasks", { stage })}</b>
          </div>
          <Stage label={t("kitchen.sceneLabel")}>
            <KitchenScene
              ingredientAsset={foods[menu.ingredients[0]].image}
              dishAsset={menu.image}
              onVisit={visit}
              keys={keys}
              command={command}
              stage={stage}
              busy={busy}
              onProgress={setProgress}
              onArrival={(id) => {
                if (id === "crate") {
                  setAtCrate(true);
                  setBusy(false);
                  lock.current = false;
                  setNotice(t("kitchen.atCrate"));
                } else
                  setNotice(
                    t("kitchen.onWay", {
                      station: stationLabel(
                        id,
                        stations.find((s) => s.id === id).label,
                      ),
                    }),
                  );
              }}
              onComplete={() => {
                dispatch({ type: "STATION", stage });
                sound("select");
                setBusy(false);
                lock.current = false;
                setProgress(1);
                setNotice(t("kitchen.complete"));
              }}
            />
          </Stage>
          {atCrate && (
            <section
              className="kitchen-pantry"
              aria-label={t("kitchen.crateLabel")}
            >
              <div className="pantry-heading">
                <b>{t("kitchen.crate")}</b>
                <span>
                  {t("kitchen.pickIngredients", {
                    selected: run.selected.length,
                    total: menu.ingredients.length,
                  })}
                </span>
              </div>
              <div className="ingredient-grid">
                {Object.entries(foods).map(([id, food]) => (
                  <button
                    key={id}
                    disabled={run.selected.includes(id)}
                    className={run.selected.includes(id) ? "picked" : ""}
                    onClick={() => chooseIngredient(id)}
                  >
                    <ModelImage asset={food.image} decorative />
                    <span>
                      {foodLabel(id, food.name)}{" "}
                      {run.selected.includes(id) ? (
                        <Check aria-hidden="true" />
                      ) : (
                        <Plus aria-hidden="true" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <div className="pantry-confirm">
                <span>
                  <b>{t("kitchen.recipe")}</b>{" "}
                  {menu.ingredients
                    .map((id) => foodLabel(id, foods[id].name))
                    .join(" + ")}
                </span>
                <Button
                  disabled={run.selected.length !== menu.ingredients.length}
                  onClick={inspect}
                >
                  {t("kitchen.ingredientsReady", {
                    selected: run.selected.length,
                    total: menu.ingredients.length,
                  })}{" "}
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </section>
          )}

          <div className="station-buttons">
            {stations.map((s, i) => (
              <button
                key={s.id}
                disabled={busy || stage !== i}
                className={
                  stage > i ? "complete" : stage === i ? "selected" : ""
                }
                onClick={() => visit(i)}
              >
                <small>0{i + 1}</small>
                {stationLabel(s.id, s.label)}
                <b>
                  {stage > i ? (
                    <Check aria-hidden="true" />
                  ) : stage === i ? (
                    <ArrowUpRight aria-hidden="true" />
                  ) : (
                    "·"
                  )}
                </b>
              </button>
            ))}
          </div>
          <div className="scene-bottomline">
            <span>{t("kitchen.controls")}</span>
            <div className="mini-pad">
              {[
                ["a", "left", ArrowLeft],
                ["w", "up", ArrowUp],
                ["s", "down", ArrowDown],
                ["d", "right", ArrowRight],
              ].map(([key, label, Icon]) => (
                <button
                  aria-label={t("kitchen.move", { direction: label })}
                  key={key}
                  {...holdKey(keys, key)}
                >
                  <Icon aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <aside className="task-card modern-task">
          <span className="eyebrow">{t("kitchen.order")}</span>
          <div className="recipe-preview">
            <ModelImage asset={menu.image} decorative />
            <div>
              <b>{menuLabel(menu.id, menu.name)}</b>
              <small>
                {menu.ingredients
                  .map((id) => foodLabel(id, foods[id].name))
                  .join(" · ")}
              </small>
            </div>
          </div>
          <h2>{titles[stage]}</h2>
          <p>
            {
              [
                t("kitchen.descriptions.0"),
                t("kitchen.descriptions.1"),
                t("kitchen.descriptions.2"),
                t("kitchen.descriptions.3"),
                t("kitchen.descriptions.4"),
              ][stage]
            }
          </p>
          <div className="order-ticket">
            {[
              t("kitchen.orderInspect"),
              t("kitchen.orderChop"),
              t("kitchen.orderCook"),
              t("kitchen.orderPlate"),
            ].map((text, i) => (
              <div key={text} className={stage > i ? "finished" : ""}>
                <span>
                  {stage > i ? <Check aria-hidden="true" /> : `0${i + 1}`}
                </span>
                {text}
                <b>{stage === i ? t("kitchen.now") : ""}</b>
              </div>
            ))}
          </div>
          {atCrate ? (
            <p className="pantry-hint">{t("kitchen.pantryHint")}</p>
          ) : stage < 4 ? (
            <Button
              variant="dark"
              className="full-button"
              disabled={busy}
              onClick={() => visit(stage)}
            >
              {busy
                ? progress > 0
                  ? t("kitchen.working", {
                      value: Math.round(progress * 100),
                    })
                  : t("kitchen.walking")
                : t("kitchen.goTo", {
                    station: stationLabel(
                      stations[stage].id,
                      stations[stage].label,
                    ).toLowerCase(),
                  })}{" "}
              <span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Button>
          ) : (
            <Button
              variant="dark"
              onClick={() => {
                dispatch({ type: "PACKING" });
                sound("pack");
                go("/packing");
              }}
            >
              {t("kitchen.startPacking")}{" "}
              <span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Button>
          )}
          <p className="game-notice" role="status">
            {notice}
          </p>
          <div className="task-foot">{t("kitchen.foot")}</div>
        </aside>
      </section>
    </Shell>
  );
}
