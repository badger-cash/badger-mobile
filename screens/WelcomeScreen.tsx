import React from "react";
import { SafeAreaView, View, Image } from "react-native";
import { NavigationScreenProps } from "react-navigation";
import styled from "styled-components";

import { T, H1, H2, Spacer, Button } from "../atoms";

import BadgerIcon from "../assets/images/icon-full.png";
import useTranslation from "../hooks/useTranslation";

const StyledWrapper = styled(SafeAreaView)`
  display: flex;
  flex: 1;
  align-items: center;
  margin: 0 16px;
`;

type Props = NavigationScreenProps & {};

const WelcomeScreen = ({ navigation }: Props) => {
  const { t } = useTranslation("WelcomeScreen");

  return (
    <StyledWrapper>
      <Spacer />
      <H1>{t("walletName")}</H1>
      <Spacer />
      <Image
        source={BadgerIcon}
        style={{
          width: 150,
          height: 150
        }}
      />
      <Spacer />
      <View
        style={{
          flex: 1
        }}
      >
        <H2
          style={{
            textAlign: "center"
          }}
        >
          {t("welcomeMessage")}
        </H2>
        <Spacer small />
        <T center>{t("description")}</T>
      </View>

      <View
        style={{
          flex: 1
        }}
      >
        <Button
          onPress={() => navigation.navigate("CreateWallet")}
          text={t("newWallet")}
        />
        <Spacer small />
        <Button
          onPress={() => navigation.navigate("RestoreFromBackup")}
          text={t("restoreWallet")}
        />
      </View>
    </StyledWrapper>
  );
};

export default WelcomeScreen;
