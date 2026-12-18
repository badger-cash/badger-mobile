import React from "react";
import { connect, ConnectedProps } from "react-redux";
import { NavigationScreenProps } from "react-navigation";
import styled from "styled-components";
import Ionicons from "react-native-vector-icons/Ionicons";

import {
  SafeAreaView,
  ScrollView,
  View,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import { getSeedViewedSelector } from "../data/accounts/selectors";

import { currencySymbolMap } from "../utils/currency-utils";
import { currencySelector } from "../data/prices/selectors";

import { T, Spacer } from "../atoms";
import { FullState } from "../data/store";
import { getLanguageOption } from "../_locales";
import useTranslation from "../hooks/useTranslation";

// import packageJson from "../package.json";

const StyledScrollView = styled(ScrollView)`
  height: 100%;
`;

const Row = styled(View)`
  height: 65;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border: solid ${props => props.theme.fg500};
  border-top-width: 0;
  border-left-width: 0;
  border-right-width: 0;
  border-bottom-width: ${StyleSheet.hairlineWidth};
  padding: 0 16px;
`;

const NotificationDot = styled(View)`
  height: 6px;
  width: 6px;
  border-radius: 6px;
  background-color: ${props => props.theme.accent500};
  margin-left: 8px;
`;

const LeftContent = styled(View)`
  flex-direction: row;
  align-items: center;
`;
const RightContent = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const OptionsRow = ({
  hasNotification,
  label,
  muted,
  pressFn,
  text
}: {
  hasNotification?: boolean;
  label?: string;
  muted?: boolean;
  pressFn(event: Event): void;
  text: string;
}) => (
  <TouchableOpacity onPress={pressFn}>
    <Row>
      <LeftContent>
        <T type={muted ? "muted2" : undefined}>{text}</T>
        {hasNotification && <NotificationDot />}
      </LeftContent>
      {label && (
        <RightContent>
          <T
            type="muted2"
            style={{
              marginRight: 8
            }}
          >
            {label}
          </T>
          <T type="muted2">
            <Ionicons name="ios-arrow-forward" size={20} />
          </T>
        </RightContent>
      )}
    </Row>
  </TouchableOpacity>
);

type PropsFromParent = NavigationScreenProps & {};

const mapStateToProps = (state: FullState) => {
  const seedViewed = getSeedViewedSelector(state);
  const fiatCurrency = currencySelector(state);
  return {
    seedViewed,
    fiatCurrency
  };
};

const mapDispatchToProps = {};

const connector = connect(mapStateToProps, mapDispatchToProps);
type PropsFromRedux = ConnectedProps<typeof connector>;
type Props = PropsFromParent & PropsFromRedux;

const MenuScreen = ({ navigation, seedViewed, fiatCurrency }: Props) => {
  const { t, language } = useTranslation("MenuScreen");
  const activeLanguageLabel = getLanguageOption(language).nativeName;

  return (
    <SafeAreaView>
      <StyledScrollView
        contentContainerStyle={{
          flexGrow: 1
        }}
      >
        <OptionsRow
          text={t("viewSeedPhrase")}
          pressFn={() => {
            navigation.navigate("ViewSeedPhrase");
          }}
          hasNotification={!seedViewed}
        />
        <OptionsRow
          text={t("currency")}
          pressFn={() => {
            navigation.navigate("SelectCurrencyScreen");
          }}
          label={`${currencySymbolMap[fiatCurrency]} ${fiatCurrency}`}
        />
        <OptionsRow
          text={t("language")}
          pressFn={() => {
            navigation.navigate("SelectLanguagesScreen");
          }}
          label={activeLanguageLabel}
        />
        <OptionsRow
          text={t("faq")}
          pressFn={() => {
            navigation.navigate("FAQScreen");
          }}
        />
        <OptionsRow
          text={t("paperWalletSweep")}
          pressFn={() => {
            navigation.navigate("SweepScreen");
          }}
        />
        <OptionsRow
          text={t("termsOfUse")}
          muted
          pressFn={() => {
            navigation.navigate("ViewTermsOfUse");
          }}
        />
        {/* <OptionsRow
          text={t("privacyPolicy")}
          muted
          pressFn={() => {
            navigation.navigate("ViewPrivacyPolicy");
          }}
        /> */}
        <OptionsRow
          text={t("contactUs")}
          muted
          pressFn={() => {
            navigation.navigate("ContactUsScreen");
          }}
        />
        <OptionsRow
          text={t("logout")}
          pressFn={() => {
            navigation.navigate("LogoutScreen");
          }}
        />
        <Spacer fill />
        <Spacer small />
        <T center size="small" type="muted2">
          {/* Version {packageJson.version} */}
          Version 0.14.2
        </T>
        <Spacer small />
      </StyledScrollView>
    </SafeAreaView>
  );
};

export default connector(MenuScreen);
