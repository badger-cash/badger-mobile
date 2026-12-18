import { NativeModules, Platform } from "react-native";
import enMessages from "./en/messages.json";
import arMessages from "./ar/messages.json";

export type LanguageCode = "en" | "ar";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "ar", name: "Arabic", nativeName: "العربية" }
];

type MessagesSchema = typeof enMessages;
export type TranslationNamespace = keyof MessagesSchema["pages"];
export type TranslationKey<N extends TranslationNamespace> =
  keyof MessagesSchema["pages"][N];

type TranslationCatalog = {
  pages: {
    [N in TranslationNamespace]?: Partial<
      Record<TranslationKey<N>, string>
    >;
  };
};

const MESSAGES: Record<LanguageCode, TranslationCatalog> = {
  en: enMessages,
  ar: arMessages
};

const isSupportedLanguage = (code: unknown): code is LanguageCode => {
  return (
    typeof code === "string" &&
    SUPPORTED_LANGUAGES.some(option => option.code === code)
  );
};

const getDeviceLanguage = (): LanguageCode => {
  try {
    const rawLocale: string | undefined =
      Platform.OS === "ios"
        ? NativeModules.SettingsManager?.settings?.AppleLocale ||
          NativeModules.SettingsManager?.settings?.AppleLanguages?.[0]
        : NativeModules.I18nManager?.localeIdentifier;

    if (typeof rawLocale === "string" && rawLocale.length > 0) {
      const normalized = rawLocale.split(/[_-]/)[0].toLowerCase();
      if (isSupportedLanguage(normalized)) {
        return normalized;
      }
    }
  } catch (e) {
    // Fall back to default language if native locale lookup fails
  }

  return DEFAULT_LANGUAGE;
};

const getLanguageOption = (code?: string): LanguageOption => {
  const matched = SUPPORTED_LANGUAGES.find(option => option.code === code);
  return matched || SUPPORTED_LANGUAGES[0];
};

const translate = <N extends TranslationNamespace>(
  language: LanguageCode,
  namespace: N,
  key: TranslationKey<N>
): string => {
  const catalog = MESSAGES[language] || MESSAGES[DEFAULT_LANGUAGE];
  const localizedPage = catalog.pages[namespace] as
    | Partial<Record<TranslationKey<N>, string>>
    | undefined;
  const localizedValue = localizedPage ? localizedPage[key] : undefined;

  if (typeof localizedValue === "string" && localizedValue.length > 0) {
    return localizedValue;
  }

  const fallbackPage = enMessages.pages[namespace] as Record<
    TranslationKey<N>,
    string
  >;
  const fallbackValue = fallbackPage ? fallbackPage[key] : undefined;

  if (typeof fallbackValue === "string") {
    return fallbackValue;
  }

  return String(key);
};

export {
  MESSAGES,
  isSupportedLanguage,
  getDeviceLanguage,
  getLanguageOption,
  translate
};
