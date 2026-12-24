import {
  ChefHat,
  CircleHelp,
  House,
  School,
  Truck,
  Utensils,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import SoundSettings from "./sound-settings";
import { useGame } from "./game-provider";
import { useLocale } from "./locale-provider";
import LanguageSwitcher from "./language-switcher";
export default function Shell({ children, phase, step }) {
  const { game, saveStatus, offline } = useGame();
  const { t } = useLocale();
  const [help, setHelp] = useState(false);
  return (
    <main className={`app-shell ${phase ? "play-shell" : "home-shell"}`}>
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">m</span>
          <span>
            mbg<span className="brand-light">adventure</span>
          </span>
        </Link>
        <nav className="top-meta" aria-label={t("nav.home")}>
          <span className="day-pill">
            {t("nav.day", { day: String(game.day || 1).padStart(2, "0") })}
          </span>
          <NavLink to="/" className="help-button" end>
            <House aria-hidden="true" /> {t("nav.home")}
          </NavLink>
          <LanguageSwitcher />
          <SoundSettings />
          <button
            className="help-button"
            onClick={() => setHelp((v) => !v)}
            aria-expanded={help}
            aria-controls="field-guide"
          >
            <CircleHelp aria-hidden="true" /> {t("nav.howToPlay")}
          </button>
        </nav>
      </header>
      {help && (
        <section className="help-panel" id="field-guide">
          <button
            className="close-help"
            aria-label={t("nav.closeHelp")}
            onClick={() => setHelp(false)}
          >
            <X aria-hidden="true" />
          </button>
          <span className="eyebrow">{t("help.eyebrow")}</span>
          <h2>{t("help.title")}</h2>
          <p>{t("help.body")}</p>
        </section>
      )}
      {phase && (
        <div className="progress-wrap">
          <div
            className="progress-line"
            role="progressbar"
            aria-label={t("nav.progress")}
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={step}
          >
            <span style={{ width: `${step * 20}%` }} />
          </div>
          <div className="progress-label">
            <span>{phase}</span>
            <span>{t("nav.step", { step })}</span>
          </div>
          <ol className="quest-steps" aria-label={t("nav.stages")}>
            {[
              [ChefHat, t("nav.menu")],
              [ChefHat, t("nav.cook")],
              [Utensils, t("nav.pack")],
              [Truck, t("nav.drive")],
              [School, t("nav.school")],
            ].map(([Icon, label], i) => (
              <li
                key={label}
                className={
                  step === i + 1 ? "current" : step > i + 1 ? "done" : ""
                }
                aria-current={step === i + 1 ? "step" : undefined}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      {children}
      <div className="save-strip">
        <span>{saveStatus}</span>
        <span>{offline}</span>
      </div>
      <footer className="footer">
        <div>
          <Link to="/" className="footer-brand">
            {t("footer.tagline")}
          </Link>
          <p>{t("footer.note")}</p>
        </div>
        <nav aria-label={t("footer.back")}>
          <Link to="/">{t("footer.back")}</Link>
          <Link to="/mission">{t("footer.start")}</Link>
          <span>
            MBG ADVENTURE ·{" "}
            {t("nav.day", { day: String(game.day || 1).padStart(2, "0") })}
          </span>
        </nav>
      </footer>
    </main>
  );
}
