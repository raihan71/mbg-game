import {
  ArrowRight,
  Pause,
  Play,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Zap,
} from "lucide-react";
import { lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import Shell from "../components/shell";
import Button from "../elements/button";
import Stage from "../components/game/stage";
import Schoolhouse from "../components/game/schoolhouse";
const DeliveryScene = lazy(() => import("../components/game/delivery-scene"));
import { useGameInput, holdKey } from "../components/game/input";
import { useGame } from "../components/game-provider";
import Roulette from "../components/game/roulette";
import { schools, countryFor } from "../lib/game";
import { sound, stopSound } from "../lib/audio";
import { createDrive } from "../lib/driving";
import { useLocale } from "../components/locale-provider";
export default function Delivery() {
  const go = useNavigate();
  const keys = useGameInput();
  const { game, dispatch } = useGame();
  const { t } = useLocale();
  const run = game.run;
  const country = countryFor(run);
  const simulation = useRef(null);
  if (!simulation.current)
    simulation.current = run.drive ? structuredClone(run.drive) : createDrive();
  const [hud, setHud] = useState(() => ({ ...simulation.current }));
  const [paused, setPaused] = useState(!!run.drive);
  const lastSave = useRef(hud.elapsed);
  const lastCue = useRef({ hits: hud.hits, boost: false, event: false });
  const dispatchRef = useRef(dispatch);
  dispatchRef.current = dispatch;
  useEffect(() => {
    if (!country) return;
    const save = () =>
      dispatchRef.current({ type: "DRIVE", drive: simulation.current });
    const hide = () => {
      if (document.hidden) {
        setPaused(true);
        save();
      }
    };
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", hide);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [country]);
  function update(next) {
    setHud(next);
    if (next.hits > lastCue.current.hits) sound("bump");
    if (next.boost && !lastCue.current.boost) sound("boost");
    if (next.event && !lastCue.current.event) sound("horn");
    lastCue.current = { hits: next.hits, boost: next.boost, event: next.event };
    if (next.done || next.elapsed - lastSave.current >= 1) {
      lastSave.current = next.elapsed;
      dispatch({ type: "DRIVE", drive: next });
      if (next.done) {
        sound("success");
        go("/results");
      }
    }
  }
  useEffect(() => {
    if (!country || paused || hud.speed < 1 || hud.event || hud.done) return;
    sound("engine");
    const timer = setInterval(() => sound("engine"), 450);
    return () => {
      clearInterval(timer);
      stopSound("engine");
    };
  }, [country, paused, hud.speed >= 1, hud.event, hud.done]);
  if (!country)
    return (
      <Shell phase={t("delivery.phaseRoulette")} step={4}>
        <section className="mission-layout">
          <div className="mission-copy">
            <span className="eyebrow">{t("delivery.eyebrowRoulette")}</span>
            <h1>
              {t("delivery.title")}
              <br />
              <em>{t("delivery.titleAccent")}</em>
            </h1>
            <p>{t("delivery.descriptionRoulette")}</p>
          </div>
          <Roulette
            items={schools}
            title={t("roulette.schoolTitle")}
            onPick={(item) => {
              dispatch({ type: "COUNTRY", id: item.id });
              sound("start");
            }}
          />
        </section>
      </Shell>
    );
  const remaining = Math.max(0, 100 - Math.floor(hud.elapsed));
  return (
    <Shell phase={t("delivery.phaseRun")} step={4}>
      <div className="game-heading">
        <div>
          <span className="eyebrow">{t("delivery.eyebrowRun")}</span>
          <h1>
            {t("delivery.runTitle")} <em>{t("delivery.runTitleAccent")}</em>
          </h1>
        </div>
        <div className="hud-chip">
          <span>{t("delivery.window")}</span>
          <b>
            {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, "0")}
          </b>
        </div>
      </div>
      <section className="modern-game-layout">
        <div className="scene-card road-scene-card">
          <div className="scene-topline">
            <span>
              <i className="live-dot" /> {country.flag}{" "}
              {country.city.toUpperCase()}
            </span>
            <button
              onClick={() => {
                sound("select");
                setPaused((v) => !v);
                dispatch({ type: "DRIVE", drive: simulation.current });
              }}
            >
              {paused ? t("delivery.resume") : t("delivery.pause")}{" "}
              {paused ? (
                <Play aria-hidden="true" />
              ) : (
                <Pause aria-hidden="true" />
              )}
            </button>
          </div>
          <Stage label={t("delivery.sceneLabel")}>
            <DeliveryScene
              simulation={simulation}
              keys={keys}
              paused={paused}
              onUpdate={update}
            />
          </Stage>
          <div className="race-overlay">
            <div>
              <small>{t("delivery.speed")}</small>
              <b>
                {Math.round(hud.speed)}
                <small> KM/H</small>
              </b>
            </div>
            <div>
              <small>{t("delivery.toSchool")}</small>
              <b>
                {hud.distance.toFixed(2)}
                <small> KM</small>
              </b>
            </div>
          </div>
          {(hud.event || paused) && (
            <div className="game-modal">
              <span className="eyebrow">
                {hud.event
                  ? t("delivery.detourEyebrow")
                  : t("delivery.breatherEyebrow")}
              </span>
              <h2>{hud.event ? t("delivery.tree") : t("delivery.paused")}</h2>
              <p>
                {hud.event
                  ? t("delivery.detourDescription")
                  : t("delivery.pausedDescription")}
              </p>
              <Button
                variant="dark"
                onClick={() => {
                  if (hud.event) {
                    simulation.current.event = false;
                    simulation.current.elapsed += 5;
                    setHud({ ...simulation.current });
                  }
                  sound("start");
                  dispatch({ type: "DRIVE", drive: simulation.current });
                  setPaused(false);
                }}
              >
                {hud.event ? t("delivery.takeDetour") : t("delivery.backRoad")}{" "}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          )}
          <div className="driving-buttons">
            {[
              ["a", "left", ArrowLeft, t("delivery.steerLeft")],
              ["w", "up", ArrowUp, t("delivery.accelerate")],
              ["s", "down", ArrowDown, t("delivery.brake")],
              ["d", "right", ArrowRight, t("delivery.steerRight")],
              [" ", "boost", Zap, t("delivery.boost")],
            ].map(([key, label, Icon, title]) => (
              <button key={key} aria-label={title} {...holdKey(keys, key)}>
                <Icon aria-hidden="true" />
                <small>{title}</small>
              </button>
            ))}
          </div>
          <div className="scene-bottomline">{t("delivery.controls")}</div>
        </div>
        <aside className="task-card modern-task">
          <span className="eyebrow">{t("delivery.nextStop")}</span>
          <Schoolhouse name={country.school} />
          <h2>{country.school}</h2>
          <p>
            {country.flag} {country.city}, {country.name}
          </p>
          <p>{t("delivery.descriptionRun")}</p>
          <div className="delivery-metrics">
            <div>
              <span>{t("delivery.routeComplete")}</span>
              <b>{Math.round(((2.8 - hud.distance) / 2.8) * 100)}%</b>
            </div>
            <div className="mini-progress">
              <span
                style={{ width: `${((2.8 - hud.distance) / 2.8) * 100}%` }}
              />
            </div>
            <div>
              <span>{t("delivery.boostReserve")}</span>
              <b>{Math.round(hud.nitro)}%</b>
            </div>
            <div className="mini-progress boost-progress">
              <span style={{ width: `${hud.nitro}%` }} />
            </div>
            <div>
              <span>{t("delivery.trafficBumps")}</span>
              <b>{hud.hits}</b>
            </div>
          </div>
          <p className="game-notice" role="status">
            {hud.event
              ? t("delivery.noticeBlocked")
              : hud.cooldown > 0
                ? t("delivery.noticeBump")
                : hud.boost
                  ? t("delivery.noticeBoost")
                  : hud.speed < 1
                    ? t("delivery.noticeStart")
                    : t("delivery.noticeGood")}
          </p>
          <div className="task-foot">{t("delivery.foot")}</div>
        </aside>
      </section>
    </Shell>
  );
}
