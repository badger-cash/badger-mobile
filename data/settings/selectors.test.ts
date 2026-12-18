import {
  settingsSelector,
  tokenFavoritesSelector,
  languageSelector
} from "./selectors";
import { FullState } from "../store";
import { DEFAULT_LANGUAGE } from "../../_locales";

describe("settings::selectors", () => {
  it("selector for setting slice", () => {
    const settingsSlice = { anything: "here" };
    const state = ({ settings: settingsSlice } as unknown) as FullState;

    expect(settingsSelector(state)).toEqual(settingsSlice);
  });

  it("selector for favorite tokens", () => {
    const tokenFavorites = ["tokenId1", "tokenId2"];
    const state = ({ settings: { tokenFavorites } } as unknown) as FullState;

    expect(tokenFavoritesSelector(state)).toEqual(tokenFavorites);
  });

  it("selector for language returns selected language", () => {
    const state = ({ settings: { language: "ar" } } as unknown) as FullState;

    expect(languageSelector(state)).toEqual("ar");
  });

  it("selector for language falls back when unset or unsupported", () => {
    const state = ({ settings: {} } as unknown) as FullState;

    expect(languageSelector(state)).toEqual(DEFAULT_LANGUAGE);
  });
});
