import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_LOCALE,
  foodLabel,
  formatNumber,
  isLocale,
  menuLabel,
  translate,
} from "./locale.js";

test("Indonesian is the default locale and supported locale validation is strict", () => {
  assert.equal(DEFAULT_LOCALE, "id");
  assert.equal(isLocale("id"), true);
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("fr"), false);
});

test("translations interpolate values and localize game labels", () => {
  assert.equal(
    translate("id", "home.continue", { day: 3 }),
    "Lanjutkan · Hari 3",
  );
  assert.equal(foodLabel("id", "chicken"), "Ayam");
  assert.equal(menuLabel("id", "garden"), "Nasi sayur");
  assert.equal(translate("en", "home.start"), "Let’s get cooking");
});

test("number formatting follows the selected locale", () => {
  assert.equal(formatNumber("id", 10000), "10.000");
  assert.equal(formatNumber("en", 10000), "10,000");
});
