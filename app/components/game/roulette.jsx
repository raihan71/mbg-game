import { RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "../../elements/button";
import ModelImage from "../model-image";
import Schoolhouse from "./schoolhouse";
import { sound } from "../../lib/audio";
import { useLocale } from "../locale-provider";
export default function Roulette({ items, title, onPick }) {
  const { t, menuLabel } = useLocale();
  const [index, setIndex] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selected, setSelected] = useState(false);
  const timer = useRef();
  const locked = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  function spin() {
    if (locked.current) return;
    locked.current = true;
    setSpinning(true);
    const target = Math.floor(Math.random() * items.length);
    const steps =
      items.length * 3 + ((target - index + items.length) % items.length);
    function finish() {
      setIndex(target);
      setSpinning(false);
      setSelected(true);
      timer.current = setTimeout(() => onPick(items[target]), 1000);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    let count = 0;
    function tick() {
      count++;
      setIndex((index + count) % items.length);
      sound("tick");
      if (count < steps)
        timer.current = setTimeout(tick, 45 + (count / steps) ** 3 * 220);
      else {
        sound("select");
        finish();
      }
    }
    tick();
  }
  const item = items[index];
  return (
    <section
      className={`roulette-card ${spinning ? "is-spinning" : ""} ${selected ? "is-selected" : ""}`}
    >
      <span className="eyebrow">{title}</span>
      <div className="roulette-pointer" aria-hidden="true">
        ▼
      </div>
      <div className="roulette-window" aria-hidden={spinning}>
        {item.image ? (
          <ModelImage asset={item.image} className="roulette-image" />
        ) : (
          <Schoolhouse compact name={item.school} />
        )}
        <h2 key={index}>{item.school || menuLabel(item.id, item.name)}</h2>
        <p>
          {item.city
            ? `${item.city}, ${item.name}`
            : t("roulette.freshAdventure")}
        </p>
      </div>
      <div className="roulette-options" aria-hidden="true">
        {items.map((option, i) => (
          <span className={index === i ? "active" : ""} key={option.id}>
            {option.school || menuLabel(option.id, option.name)}
          </span>
        ))}
      </div>
      <Button disabled={spinning || selected} onClick={spin}>
        {selected
          ? t("roulette.selected")
          : spinning
            ? t("roulette.spinning")
            : item.school
              ? t("roulette.pickSchool")
              : t("roulette.spin")}{" "}
        <span>
          <RotateCw aria-hidden="true" />
        </span>
      </Button>
      <p role="status">
        {selected
          ? t("roulette.statusSelected", {
              name: item.school || menuLabel(item.id, item.name),
            })
          : spinning
            ? t("roulette.statusSpinning")
            : t("roulette.statusIdle")}
      </p>
    </section>
  );
}
