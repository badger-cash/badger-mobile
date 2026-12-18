import enMessages from "./en/messages.json";
import arMessages from "./ar/messages.json";
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  isSupportedLanguage,
  getLanguageOption,
  translate,
  TranslationNamespace
} from "./index";

describe("_locales", () => {
  it("keeps English and Arabic locale catalogs in complete key parity", () => {
    const enPages = Object.keys(enMessages.pages).sort();
    const arPages = Object.keys(arMessages.pages).sort();

    expect(arPages).toEqual(enPages);

    enPages.forEach(page => {
      const enKeys = Object.keys(
        enMessages.pages[page as TranslationNamespace]
      ).sort();
      const arKeys = Object.keys(
        arMessages.pages[page as TranslationNamespace]
      ).sort();

      expect(arKeys).toEqual(enKeys);

      enKeys.forEach(key => {
        const enValue = (enMessages.pages as Record<
          string,
          Record<string, string>
        >)[page][key];
        const arValue = (arMessages.pages as Record<
          string,
          Record<string, string>
        >)[page][key];

        expect(typeof enValue).toBe("string");
        expect(enValue.trim().length).toBeGreaterThan(0);
        expect(typeof arValue).toBe("string");
        expect(arValue.trim().length).toBeGreaterThan(0);
      });
    });
  });

  it("validates supported languages", () => {
    expect(isSupportedLanguage("en")).toBe(true);
    expect(isSupportedLanguage("ar")).toBe(true);
    expect(isSupportedLanguage("fr")).toBe(false);
    expect(isSupportedLanguage(undefined)).toBe(false);
    expect(isSupportedLanguage(null)).toBe(false);
  });

  it("returns matching language option or falls back to default", () => {
    expect(getLanguageOption("ar")).toEqual({
      code: "ar",
      name: "Arabic",
      nativeName: "العربية"
    });
    expect(getLanguageOption("unknown")).toEqual(SUPPORTED_LANGUAGES[0]);
    expect(getLanguageOption(undefined).code).toBe(DEFAULT_LANGUAGE);
  });

  it("translates strings in English and Arabic", () => {
    expect(translate("en", "WelcomeScreen", "newWallet")).toBe("New Wallet");
    expect(translate("ar", "WelcomeScreen", "newWallet")).toBe("محفظة جديدة");
    expect(translate("ar", "MainTabNavigator", "tabHome")).toBe("الرئيسية");
  });
});
