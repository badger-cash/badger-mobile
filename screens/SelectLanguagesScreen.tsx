import React from "react";
import styled from "styled-components";
import { connect, ConnectedProps } from "react-redux";
import Ionicons from "react-native-vector-icons/Ionicons";
import { NavigationScreenProps } from "react-navigation";
import {
  SafeAreaView,
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity
} from "react-native";

import { FullState } from "../data/store";
import { setLanguage } from "../data/settings/actions";
import { languageSelector } from "../data/settings/selectors";
import {
  LanguageCode,
  LanguageOption,
  SUPPORTED_LANGUAGES,
  getLanguageOption
} from "../_locales";
import useTranslation from "../hooks/useTranslation";

import { T, Spacer } from "../atoms";

const ScreenWrapper = styled(View)`
  height: 100%;
`;

const ActiveSection = styled(View)`
  padding: 0 16px;
  border-bottom-width: ${StyleSheet.hairlineWidth};
  border-color: ${props => props.theme.fg500};
`;

const RowContainer = styled(TouchableOpacity)`
  padding: 0 16px;
  border-bottom-width: ${StyleSheet.hairlineWidth};
  border-color: ${props => props.theme.fg500};
`;

const RowTextContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

type PropsLanguageRow = {
  text: string;
  onPress(): void;
  isActive: boolean;
};

const LanguageRow = ({ text, onPress, isActive }: PropsLanguageRow) => (
  <RowContainer onPress={onPress}>
    <Spacer small />
    <RowTextContainer>
      <T type={isActive ? "primary" : undefined}>{text}</T>
      {isActive && (
        <T type="primary">
          <Ionicons name="ios-checkmark-circle" size={18} />
        </T>
      )}
    </RowTextContainer>
    <Spacer small />
  </RowContainer>
);

type PropsFromParent = NavigationScreenProps & {};

const mapStateToProps = (state: FullState) => {
  return {
    languageActive: languageSelector(state)
  };
};

const mapDispatchToProps = {
  setLanguage
};

const connector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof connector>;
type Props = PropsFromParent & PropsFromRedux;

const formatLanguageLabel = (option: LanguageOption): string =>
  option.name === option.nativeName
    ? option.name
    : `${option.name} - ${option.nativeName}`;

const SelectLanguagesScreen = ({ languageActive, setLanguage }: Props) => {
  const { t } = useTranslation("SelectLanguagesScreen");
  const activeOption = getLanguageOption(languageActive);

  const updateLanguage = (code: LanguageCode) => {
    setLanguage(code);
  };

  return (
    <SafeAreaView>
      <ScreenWrapper>
        <ActiveSection>
          <Spacer />
          <T center>{t("activeLanguage")}:</T>
          <Spacer tiny />
          <T center weight="bold">
            {formatLanguageLabel(activeOption)}
          </T>
          <Spacer />
        </ActiveSection>
        <ScrollView>
          {SUPPORTED_LANGUAGES.map((option: LanguageOption) => {
            return (
              <LanguageRow
                key={option.code}
                text={formatLanguageLabel(option)}
                onPress={() => updateLanguage(option.code)}
                isActive={languageActive === option.code}
              />
            );
          })}
          <Spacer />
        </ScrollView>
      </ScreenWrapper>
    </SafeAreaView>
  );
};

export default connector(SelectLanguagesScreen);
