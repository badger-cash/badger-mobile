import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Linking,
  TouchableOpacity
} from "react-native";
import { NavigationScreenProps } from "react-navigation";
import styled from "styled-components";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome from "react-native-vector-icons/FontAwesome";

import { T, Spacer } from "../atoms";
import useTranslation from "../hooks/useTranslation";

const ScreenWrapper = styled(ScrollView)`
  padding: 7px 16px;
`;

type Props = NavigationScreenProps & {};

const ContactUsScreen = (props: Props) => {
  const { t } = useTranslation("ContactUsScreen");

  return (
    <SafeAreaView
      style={{
        height: "100%"
      }}
    >
      <ScreenWrapper
        contentContainerStyle={{
          flexGrow: 1
        }}
      >
        <Spacer />
        <T center>{t("enjoyingWallet")}</T>
        <Spacer small />
        <T center>{t("getInTouch")}</T>
        <Spacer large />
        <T center>
          <Ionicons name="ios-mail" size={22} /> {t("email")}
        </T>
        <Spacer tiny />
        <TouchableOpacity
          onPress={() =>
            Linking.openURL("mailto:info@badger.cash?subject=Badger Wallet")
          }
        >
          <T center size="large">
            info@badger.cash
          </T>
        </TouchableOpacity>
        <Spacer />
        <T center>
          <FontAwesome name="telegram" size={22} /> {t("telegram")}
        </T>
        <Spacer tiny />
        <TouchableOpacity
          onPress={() =>
            Linking.openURL("https://t.me/joinchat/188N82Umbe5lNGVh")
          }
        >
          <T center size="large">
            {t("badgerWalletGroup")}
          </T>
        </TouchableOpacity>
        <Spacer />
      </ScreenWrapper>
    </SafeAreaView>
  );
};

export default ContactUsScreen;
