import {
  REMOVE_TOKEN_FROM_FAVORITES,
  ADD_TOKEN_TO_FAVORITES,
  SET_LANGUAGE
} from "./constants";
import { LanguageCode } from "../../_locales";

const addTokenToFavorites = (tokenId: string) => ({
  type: ADD_TOKEN_TO_FAVORITES,
  payload: tokenId
});

const removeTokenFromFavorites = (tokenId: string) => ({
  type: REMOVE_TOKEN_FROM_FAVORITES,
  payload: tokenId
});

const setLanguage = (language: LanguageCode) => ({
  type: SET_LANGUAGE,
  payload: language
});

export { addTokenToFavorites, removeTokenFromFavorites, setLanguage };
