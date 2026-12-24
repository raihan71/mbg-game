import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation } from "react-router";
import {
  gameReducer,
  initialGame,
  parseGame,
  runPath,
  SAVE_KEY,
} from "../lib/game";
import {
  loadSounds,
  muteAudio,
  setAudioVolume,
  unlockAudio,
} from "../lib/audio";
import { useLocale } from "./locale-provider";
const GameContext = createContext(null);
export const useGame = () => useContext(GameContext);
export default function GameProvider({ children }) {
  const { t } = useLocale();
  const [game, setGame] = useState(initialGame);
  const current = useRef(game);
  const [ready, setReady] = useState(false);
  const [saveStatusKey, setSaveStatusKey] = useState("loading");
  const [offlineKey, setOfflineKey] = useState("preparing");
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(55);
  const location = useLocation();
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      const saved = raw ? parseGame(raw) : initialGame();
      const next = saved || initialGame();
      next.best = Math.max(
        next.best,
        Number.isFinite(Number(localStorage.getItem("mbg-best")))
          ? Math.max(0, Number(localStorage.getItem("mbg-best")))
          : 0,
      );
      current.current = next;
      setGame(next);
      const silent = localStorage.getItem("mbg-muted") === "true";
      setMuted(silent);
      muteAudio(silent);
      const savedVolume = localStorage.getItem("mbg-volume");
      if (savedVolume !== null && savedVolume.trim() !== "") {
        const parsed = Number(savedVolume);
        if (Number.isFinite(parsed)) {
          const level = Math.min(100, Math.max(0, parsed));
          setVolume(level);
          setAudioVolume(level / 100);
        }
      }
      setSaveStatusKey(raw && !saved ? "oldSave" : "saved");
    } catch {
      setSaveStatusKey("storageUnavailable");
    }
    void loadSounds();
    setReady(true);
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);
  useEffect(() => {
    if (!import.meta.env.PROD) {
      setOfflineKey("production");
      return;
    }
    if (!("serviceWorker" in navigator)) {
      setOfflineKey("unavailable");
      return;
    }
    let live = true;
    const update = () => {
      if (live) setOfflineKey(navigator.onLine ? "ready" : "playing");
    };
    navigator.serviceWorker
      .register("/sw.js")
      .then(async (registration) => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "redundant" && live) setOfflineKey("failed");
        });
        await navigator.serviceWorker.ready;
        update();
        window.addEventListener("online", update);
        window.addEventListener("offline", update);
      })
      .catch(() => {
        if (live) setOfflineKey("failed");
      });
    return () => {
      live = false;
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  function dispatch(action) {
    const next = gameReducer(current.current, action);
    if (next === current.current) return;
    current.current = next;
    setGame(next);
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(next));
      localStorage.setItem("mbg-best", String(next.best));
      setSaveStatusKey("saved");
    } catch {
      setSaveStatusKey("storageFull");
    }
  }
  function toggleSound() {
    const next = !muted;
    setMuted(next);
    muteAudio(next);
    unlockAudio();
    try {
      localStorage.setItem("mbg-muted", String(next));
    } catch {}
  }
  function changeVolume(value) {
    if (!Number.isFinite(value)) return;
    const level = Math.min(100, Math.max(0, value));
    setVolume(level);
    setAudioVolume(level / 100);
    setMuted(false);
    muteAudio(false);
    unlockAudio();
    try {
      localStorage.setItem("mbg-volume", String(level));
      localStorage.setItem("mbg-muted", "false");
    } catch {}
  }
  const guarded = ["/kitchen", "/packing", "/delivery", "/results"].includes(
    location.pathname,
  );
  const wrongPhase = guarded && location.pathname !== runPath(game.run);
  return (
    <GameContext.Provider
      value={{
        game,
        dispatch,
        ready,
        saveStatus: t(`status.${saveStatusKey}`),
        offline: t(
          `status.offline${offlineKey[0].toUpperCase()}${offlineKey.slice(1)}`,
        ),
        muted,
        toggleSound,
        volume,
        changeVolume,
      }}
    >
      {guarded && !ready ? (
        <main className="app-shell">
          <p role="status">{t("status.loading")}</p>
        </main>
      ) : wrongPhase ? (
        <Navigate replace to={runPath(game.run)} />
      ) : (
        children
      )}
    </GameContext.Provider>
  );
}
