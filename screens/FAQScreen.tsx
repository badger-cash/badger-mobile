import * as React from "react";
import {
  SafeAreaView,
  ScrollView,
  Linking,
  TouchableOpacity
} from "react-native";
import { NavigationScreenProps } from "react-navigation";
import styled from "styled-components";

import { T, Spacer } from "../atoms";
import useTranslation from "../hooks/useTranslation";

const ScreenWrapper = styled(ScrollView)`
  padding: 7px 16px;
`;

type FAQProps = {
  title: string;
  children: React.ReactNode;
};

const FAQItem = ({ title, children }: FAQProps) => (
  <>
    <Spacer />
    <T weight="bold">{title}</T>
    <Spacer tiny />
    {children}
  </>
);

type Props = NavigationScreenProps & {};

const FAQScreen = (props: Props) => {
  const { t } = useTranslation("FAQScreen");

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
        <FAQItem title={t("faq1Title")}>
          <T>{t("faq1Body")}</T>
          <TouchableOpacity
            onPress={() => Linking.openURL("http://www.badger.cash")}
          >
            <T type="accent">badger.cash</T>
          </TouchableOpacity>
        </FAQItem>
        <FAQItem title={t("faq2Title")}>
          <T>{t("faq2Body")}</T>
        </FAQItem>
        <FAQItem title={t("faq3Title")}>
          <T>{t("faq3Body")}</T>
          <TouchableOpacity
            onPress={() => Linking.openURL("https://bitcoincash.org")}
          >
            <T type="accent">bitcoincash.org</T>
          </TouchableOpacity>
        </FAQItem>

        <FAQItem title={t("faq4Title")}>
          <T>{t("faq4Body")}</T>
          <Spacer small />
          <T>{t("faq4Body2")}</T>

          <TouchableOpacity
            onPress={() => Linking.openURL("https://simpleledger.cash")}
          >
            <T type="accent">simpleledger.cash</T>
          </TouchableOpacity>
        </FAQItem>

        <FAQItem title={t("faq5Title")}>
          <T>{t("faq5Body")}</T>
          <Spacer small />
          <T>{t("faq5Body2")}</T>
        </FAQItem>

        <FAQItem title={t("faq6Title")}>
          <T>{t("faq6Body")}</T>
          <Spacer small />
          <T>{t("faq6Body2")}</T>
        </FAQItem>

        <FAQItem title={t("faq7Title")}>
          <T>{t("faq7Body")}</T>
          <Spacer small />
          <T>{t("faq7Body2")}</T>
        </FAQItem>

        <Spacer large />
      </ScreenWrapper>
    </SafeAreaView>
  );
};

export default FAQScreen;
