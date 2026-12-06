import { describe, expect, it } from "vite-plus/test";

import { localeDirection, resolveLocaleSelection } from "./locales.ts";

const SUPPORTED = ["en", "pt-BR", "zh"];

describe("resolveLocaleSelection", () => {
  it.each([
    [["pt-BR-u-nu-latn", "en-GB"], "pt-BR", "pt-BR-u-nu-latn"],
    [["zh-TW-u-nu-latn", "en-US"], "en", "en-US"],
  ] as const)("system languages %j", (systemLocales, catalogLocale, formattingLocale) => {
    expect(resolveLocaleSelection("system", systemLocales, SUPPORTED, "en")).toEqual({
      catalogLocale,
      formattingLocale,
    });
  });
});

describe("localeDirection", () => {
  it.each([
    ["ar", "rtl"],
    ["ar-SA", "rtl"],
    ["AR", "rtl"],
    ["fa", "rtl"],
    ["he", "rtl"],
    ["ur", "rtl"],
    ["en", "ltr"],
    ["pt-BR", "ltr"],
    ["arn", "ltr"],
    ["", "ltr"],
  ] as const)("%s reads %s", (locale, direction) => {
    expect(localeDirection(locale)).toBe(direction);
  });
});
