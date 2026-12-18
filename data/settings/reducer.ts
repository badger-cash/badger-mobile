import { AnyAction } from "redux";
import {
  REMOVE_TOKEN_FROM_FAVORITES,
  ADD_TOKEN_TO_FAVORITES,
  SET_LANGUAGE
} from "./constants";
import { LanguageCode, isSupportedLanguage } from "../../_locales";

export interface SettingsState {
  tokenFavorites: string[] | undefined;
  language?: LanguageCode;
}
export const initialState: SettingsState = {
  tokenFavorites: [],
  language: undefined
};

const addTokenToFavorites = (
  state: SettingsState,
  tokenId: string
): SettingsState => {
  const { tokenFavorites } = state;
  const updatedFavorites = tokenFavorites
    ? [...new Set([...tokenFavorites, tokenId])]
    : [tokenId];

  return {
    ...state,
    tokenFavorites: updatedFavorites
  };
};

const removeTokenFromFavorites = (
  state: SettingsState,
  tokenId: string
): SettingsState => {
  const { tokenFavorites } = state;
  const updatedFavorites = tokenFavorites
    ? tokenFavorites.filter(x => x !== tokenId)
    : [];

  return {
    ...state,
    tokenFavorites: updatedFavorites
  };
};

const setLanguage = (
  state: SettingsState,
  language: unknown
): SettingsState => {
  if (!isSupportedLanguage(language)) {
    return state;
  }

  return {
    ...state,
    language
  };
};

const settings = (state = initialState, action: AnyAction): SettingsState => {
  switch (action.type) {
    case ADD_TOKEN_TO_FAVORITES:
      return addTokenToFavorites(state, action.payload);

    case REMOVE_TOKEN_FROM_FAVORITES:
      return removeTokenFromFavorites(state, action.payload);

    case SET_LANGUAGE:
      return setLanguage(state, action.payload);

    default:
      return state;
  }
};

export default settings;
