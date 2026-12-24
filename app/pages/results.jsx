import { House, RotateCw } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Shell from "../components/shell";
import Button from "../elements/button";
import Celebration from "../components/game/celebration";
import { useGame } from "../components/game-provider";
import { menuFor, countryFor } from "../lib/game";
import { sound, stopSound } from "../lib/audio";
import { useLocale } from "../components/locale-provider";

export default function Results() {
  const go = useNavigate();
  const { game } = useGame();
  const { t, menuLabel, formatNumber } = useLocale();
  const run = game.run;
  const menu = menuFor(run);
  const country = countryFor(run);
  const late = run.drive.elapsed > 100;
  useEffect(() => {
    let timer;
    let attempts = 0;
    const cheer = () => {
      if (sound("cheer") || ++attempts >= 25) clearInterval(timer);
    };
    timer = setInterval(cheer, 200);
    cheer();
    return () => {
      clearInterval(timer);
      stopSound("cheer");
    };
  }, []);

  return (
    <Shell phase={t("results.phase")} step={5}>
      <div className="results-confetti" aria-hidden="true">
        <DotLottieReact src="/motions/particle-export.lottie" loop autoplay />
      </div>
      <section className="results-hero">
        <span className="eyebrow">
          {t("results.complete", {
            day: game.day,
            flag: country.flag,
            school: country.school,
          })}
        </span>
        <Celebration color={country.color} school={country.school} />
        <h1>
          {t("results.title")} <em>{t("results.titleAccent")}</em>
        </h1>
        <p>
          {t("results.description", {
            menu: menuLabel(menu.id, menu.name),
            city: country.city,
          })}
        </p>
        <div className="result-score">
          <span>{t("results.score")}</span>
          <strong>{formatNumber(run.score)}</strong>
          <span className="rank-pill">
            {run.score >= 9000
              ? t("results.rankHero")
              : run.score >= 7000
                ? t("results.rankGreat")
                : t("results.rankPractice")}
          </span>
        </div>
      </section>
      <section className="results-grid">
        <div className="score-card">
          <span className="eyebrow">{t("results.adventure")}</span>
          {[
            [t("results.menu"), menuLabel(menu.id, menu.name)],
            [t("results.destination"), country.name],
            [t("results.mistakes"), run.mistakes],
            [t("results.bumpCount"), run.drive.hits],
            [
              t("results.time"),
              t("results.seconds", { value: Math.floor(run.drive.elapsed) }),
            ],
            [
              t("results.arrival"),
              late ? t("results.late") : t("results.onTime"),
            ],
          ].map(([label, value]) => (
            <div className="score-row" key={label}>
              <div>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            </div>
          ))}
        </div>
        <div className="reaction-card">
          <span className="eyebrow">{t("results.note")}</span>
          <h2>{t("results.thanks")}</h2>
          <p>{t("results.quote")}</p>
          <p>
            {country.school} · {country.city}
          </p>
          <p className="game-notice">{t("results.scoring")}</p>
        </div>
      </section>
      <div className="results-actions">
        <Button onClick={() => go("/mission")}>
          {t("results.tomorrow")} <RotateCw aria-hidden="true" />
        </Button>
        <Button variant="quiet" onClick={() => go("/")}>
          {t("error.back")} <House aria-hidden="true" />
        </Button>
        <span className="best-note">
          {t("results.personalBest")} <b>{formatNumber(game.best)}</b>
        </span>
      </div>
    </Shell>
  );
}
