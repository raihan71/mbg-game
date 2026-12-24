import { Sparkles } from "lucide-react";
import ModelImage from "./model-image";
import { images } from "../configs/images";
import { useLocale } from "./locale-provider";
export default function Art() {
  const { t } = useLocale();
  return (
    <div className="hero-illustration" aria-label={t("home.aria")}>
      <span className="chef-speech">{t("kitchen.titles.4")}</span>
      <ModelImage asset={images.chefIdle} className="hero-chef" />
      <ModelImage
        asset={images.vegetable}
        className="hero-ingredient ingredient-greens"
        decorative
      />
      <ModelImage
        asset={images.fruits}
        className="hero-ingredient ingredient-fruit"
        decorative
      />
      <ModelImage
        asset={images.tomato}
        className="hero-ingredient ingredient-tomato"
        decorative
      />
      <span className="illustration-spark spark-one">
        <Sparkles aria-hidden="true" />
      </span>
      <span className="illustration-spark spark-two">
        <Sparkles aria-hidden="true" />
      </span>
    </div>
  );
}
