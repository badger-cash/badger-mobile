import { useCallback } from "react";
import { useSelector } from "react-redux";
import { languageSelector } from "../data/settings/selectors";
import {
  LanguageCode,
  TranslationNamespace,
  TranslationKey,
  translate
} from "../_locales";

const useTranslation = <N extends TranslationNamespace>(
  namespace: N
): { t: (key: TranslationKey<N>) => string; language: LanguageCode } => {
  const language: LanguageCode = useSelector(languageSelector);

  const t = useCallback(
    (key: TranslationKey<N>): string => translate(language, namespace, key),
    [language, namespace]
  );

  return { t, language };
};

export default useTranslation;
