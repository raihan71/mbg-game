import { ArrowRight, Check, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import Shell from "../components/shell";
import Button from "../elements/button";
import ModelImage from "../components/model-image";
import { useGame } from "../components/game-provider";
import { foods, menuFor, packingOrder } from "../lib/game";
import { sound } from "../lib/audio";
import { useLocale } from "../components/locale-provider";
export default function Packing() {
  const go = useNavigate();
  const { game, dispatch } = useGame();
  const run = game.run;
  const menu = menuFor(run);
  const order = packingOrder(run);
  const count = run.packed.length;
  const catalog = { ...foods, dish: { name: menu.name, image: menu.image } };
  const { t, foodLabel, menuLabel } = useLocale();
  const itemLabel = (id) =>
    id === "dish"
      ? menuLabel(menu.id, menu.name)
      : foodLabel(id, catalog[id].name);
  const [notice, setNotice] = useState(t("packing.description"));
  function add(id) {
    if (count === order.length) return;
    const correct = order[count] === id;
    dispatch({ type: "PACK", id });
    sound(correct ? "pack" : "error");
    setNotice(
      correct
        ? t("packing.packed", {
            item: itemLabel(id),
            status:
              count === 3
                ? t("packing.lunchComplete")
                : t("packing.nextStatus"),
          })
        : t("packing.notYet", { item: itemLabel(order[count]) }),
    );
  }
  return (
    <Shell phase={t("packing.phase")} step={3}>
      <div className="game-heading">
        <div>
          <span className="eyebrow">{t("packing.eyebrow")}</span>
          <h1>
            {t("packing.title")} <em>{t("packing.titleAccent")}</em>
          </h1>
        </div>
        <div className="hud-chip">
          <span>{t("packing.portions")}</span>
          <b>
            {count}
            <small> / {order.length}</small>
          </b>
        </div>
      </div>
      <section className="modern-game-layout">
        <div className="scene-card packing-board">
          <div className="scene-topline">
            <span>{t("packing.tray")}</span>
            <b>{menuLabel(menu.id, menu.name)}</b>
          </div>
          <p className="packing-next" role="status">
            {count < order.length
              ? t("packing.next", {
                  item: itemLabel(order[count]),
                  step: count + 1,
                  total: order.length,
                })
              : t("packing.complete")}
          </p>
          <div className="lunch-tray" aria-label={t("packing.mealLabel")}>
            {order.map((id, i) => (
              <div
                className={`tray-slot ${i < count ? "filled" : i === count ? "next-slot" : ""}`}
                key={id}
              >
                {i < count ? (
                  <>
                    <ModelImage asset={catalog[id].image} decorative />
                    <b>
                      {id === "dish"
                        ? t("packing.cooked", {
                            menu: menuLabel(menu.id, menu.name),
                          })
                        : itemLabel(id)}
                    </b>
                  </>
                ) : (
                  <>
                    <span>{i + 1}</span>
                    <small>
                      {i === count
                        ? t("packing.nextPortion")
                        : t("packing.waiting")}
                    </small>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="serving-label">{t("packing.counter")}</div>
          <div className="ingredient-grid packing-choices">
            {["milk", "fruit", "dish", "vegetable"].map((id) => (
              <button
                key={id}
                disabled={run.packed.includes(id)}
                onClick={() => add(id)}
              >
                <ModelImage asset={catalog[id].image} decorative />
                <span>
                  {id === "dish"
                    ? t("packing.cooked", {
                        menu: menuLabel(menu.id, menu.name),
                      })
                    : itemLabel(id)}{" "}
                  {run.packed.includes(id) ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Plus aria-hidden="true" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        <aside className="task-card">
          <span className="eyebrow">{t("packing.ticket")}</span>
          <h2>{t("packing.ready")}</h2>
          <p>{t("packing.description")}</p>
          <ol className="packing-ticket">
            {order.map((id, i) => (
              <li
                key={id}
                className={
                  i < count ? "finished" : i === count ? "current" : ""
                }
              >
                <span>{i < count ? <Check aria-hidden="true" /> : i + 1}</span>
                <b>{itemLabel(id)}</b>
                <small>
                  {i === count
                    ? t("packing.nextLabel")
                    : i < count
                      ? t("packing.packedLabel")
                      : ""}
                </small>
              </li>
            ))}
          </ol>
          <p className="game-notice" role="status">
            {notice}
          </p>
          <Button
            disabled={count !== order.length}
            onClick={() => {
              dispatch({ type: "DELIVERY" });
              sound("start");
              go("/delivery");
            }}
          >
            {t("packing.seal")} <ArrowRight aria-hidden="true" />
          </Button>
        </aside>
      </section>
    </Shell>
  );
}
