import { createSelector } from "reselect";
import { FullState } from "../store";
import {
  LanguageCode,
  getDeviceLanguage,
  isSupportedLanguage
} from "../../_locales";

const settingsSelector = (state: FullState) => state.settings;

const tokenFavoritesSelector = createSelector(settingsSelector, settings => {
  return settings.tokenFavorites;
});

const languageSelector = createSelector(
  settingsSelector,
  (settings): LanguageCode => {
    if (isSupportedLanguage(settings && settings.language)) {
      return settings.language;
    }
    return getDeviceLanguage();
  }
);

export { settingsSelector, tokenFavoritesSelector, languageSelector };
