import React, { useEffect } from "react";
import styled from "styled-components";
import { SafeAreaView, ActivityIndicator } from "react-native";
import { NavigationScreenProps } from "react-navigation";
import { connect, ConnectedProps } from "react-redux";

import { Spacer, T } from "../atoms";

import { hasMnemonicSelector } from "../data/accounts/selectors";
import { getAccount } from "../data/accounts/actions";
import { FullState } from "../data/store";
import useTranslation from "../hooks/useTranslation";

const ScreenWrapper = styled(SafeAreaView)`
  align-items: center;
  justify-content: center;
  flex: 1;
`;

type PropsFromParent = NavigationScreenProps & {};

// Redux connection
const mapStateToProps = (state: FullState) => ({
  isCreated: hasMnemonicSelector(state)
});

const mapDispatchToProps = {
  getAccount
};

const connector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof connector>;
type Props = PropsFromRedux & PropsFromParent;

const CreateWalletScreen = ({ navigation, isCreated, getAccount }: Props) => {
  const { t } = useTranslation("CreateWalletScreen");

  useEffect(() => {
    if (isCreated) {
      navigation.navigate("Main");
    } else {
      getAccount();
    }
  }, [isCreated]);

  return (
    <ScreenWrapper>
      <ActivityIndicator size="large" color="green" />
      <Spacer />
      <T monospace>{t("loadingWallet")}</T>
    </ScreenWrapper>
  );
};

export default connector(CreateWalletScreen);
