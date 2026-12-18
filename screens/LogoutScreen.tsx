import React from "react";
import { View, ScrollView, SafeAreaView } from "react-native";
import { NavigationScreenProps } from "react-navigation";
import { connect, ConnectedProps } from "react-redux";
import styled from "styled-components";
import _ from "lodash";

import { Button, T, Spacer, SwipeButton } from "../atoms";
import { logoutAccount } from "../data/accounts/actions";
import { FullState } from "../data/store";
import useTranslation from "../hooks/useTranslation";

const ButtonContainer = styled(View)``;
const Screen = styled(SafeAreaView)`
  flex: 1;
  margin: 0 16px;
`;

type PropsFromParent = NavigationScreenProps & {};

const mapStateToProps = (state: FullState) => {
  return {};
};

const mapDispatchToProps = {
  logoutAccount
};

const connector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof connector>;
type Props = PropsFromParent & PropsFromRedux;

const LogoutScreen = ({ navigation, logoutAccount }: Props) => {
  const { t } = useTranslation("LogoutScreen");

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1
        }}
      >
        <Spacer />
        <T center>{t("aboutToLogout")}</T>
        <Spacer />
        <T center>{t("makeSureBackup")}</T>
        <Spacer />
        <T center>{t("ifSeedLost")}</T>
        <Spacer small />

        <Spacer fill />

        <ButtonContainer>
          <Button
            nature="cautionGhost"
            text={t("cancel")}
            onPress={() => navigation.goBack()}
          />
          <Spacer />
          <SwipeButton
            swipeFn={() => {
              logoutAccount();

              _.delay(() => navigation.navigate("AuthLoadingCheck"), 25);
            }}
            labelAction={t("swipeAction")}
            labelRelease={t("swipeRelease")}
            labelHalfway={t("swipeHalfway")}
          />
        </ButtonContainer>
        <Spacer />
      </ScrollView>
    </Screen>
  );
};

export default connector(LogoutScreen);
