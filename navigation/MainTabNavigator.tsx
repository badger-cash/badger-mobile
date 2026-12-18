import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

import HomeScreen from "../screens/HomeScreen";
import MenuScreen from "../screens/MenuScreen";
import ViewSeedScreen from "../screens/ViewSeedScreen";
import WalletDetailScreen from "../screens/WalletDetailScreen";
import ReceiveScreen from "../screens/ReceiveScreen";
import LogoutScreen from "../screens/LogoutScreen";
import ContactUsScreen from "../screens/ContactUsScreen";
import SelectCurrencyScreen from "../screens/SelectCurrencyScreen";
import SelectLanguagesScreen from "../screens/SelectLanguagesScreen";
import RequestScreen from "../screens/RequestScreen";
import FAQScreen from "../screens/FAQScreen";
import KeySweepScreen from "../screens/KeySweepScreen";

//SendStack
import SendSetupScreen from "../screens/SendSetupScreen";
import SendConfirmScreen from "../screens/SendConfirmScreen";
import SendSuccessScreen from "../screens/SendSuccessScreen";
import Bip70ConfirmScreen from "../screens/Bip70ConfirmScreen";
import Bip70SuccessScreen from "../screens/Bip70SuccessScreen";

import { ViewTermsOfUseScreen } from "../screens/TermsOfUseScreen";
import { ViewPrivacyNoticeScreen } from "../screens/PrivacyNoticeScreen";

import { spaceBadger as theme } from "../themes/spaceBadger";
import useTranslation from "../hooks/useTranslation";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => {
  const { t } = useTranslation("MainTabNavigator");

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleStyle: {
          color: theme.primary500
        },
        headerTintColor: theme.primary500,
        headerTitleStyle: {
          color: theme.fg100
        }
      }}
    >
      <Stack.Screen
        name="WalletDashboard"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="WalletDetailScreen"
        component={WalletDetailScreen}
        options={({ route }) => ({
          title: `$${route.params?.symbol}`
        })}
      />
      <Stack.Screen
        name="RequestSetup"
        component={RequestScreen}
        options={{ title: t("request") }}
      />
    </Stack.Navigator>
  );
};

const MenuStack = () => {
  const { t } = useTranslation("MainTabNavigator");

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
        headerBackTitleStyle: {
          color: theme.primary500
        },
        headerTintColor: theme.primary500,
        headerTitleStyle: {
          color: theme.fg100
        }
      }}
    >
      <Stack.Screen
        name="Menu"
        component={MenuScreen}
        options={{ title: t("menu") }}
      />
      <Stack.Screen
        name="ViewSeedPhrase"
        component={ViewSeedScreen}
        options={{ title: t("viewSeed") }}
      />
      <Stack.Screen
        name="FAQScreen"
        component={FAQScreen}
        options={{ title: t("faq") }}
      />
      <Stack.Screen
        name="SweepScreen"
        component={KeySweepScreen}
        options={{ title: t("sweep") }}
      />
      <Stack.Screen
        name="ContactUsScreen"
        component={ContactUsScreen}
        options={{ title: t("contactUs") }}
      />
      <Stack.Screen
        name="LogoutScreen"
        component={LogoutScreen}
        options={{ title: t("logout") }}
      />
      <Stack.Screen
        name="SelectCurrencyScreen"
        component={SelectCurrencyScreen}
        options={{ title: t("selectCurrency") }}
      />
      <Stack.Screen
        name="SelectLanguagesScreen"
        component={SelectLanguagesScreen}
        options={{ title: t("selectLanguage") }}
      />
    </Stack.Navigator>
  );
};

const ReceiveStack = () => {
  const { t } = useTranslation("MainTabNavigator");

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Receive"
        component={ReceiveScreen}
        options={{
          title: t("receive"),
          headerShown: true,
          headerTitleAlign: "center"
        }}
      />
    </Stack.Navigator>
  );
};

const BottomTabNavigator = () => {
  const { t } = useTranslation("MainTabNavigator");

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, horizontal, tintColor }) => {
          // default icon
          let iconName = "ios-menu";

          if (route.name === "Home") {
            iconName = `ios-wallet`;
          } else if (route.name === "Menu") {
            iconName = `ios-menu`;
          } else if (route.name === "Receive") {
            iconName = "ios-download";
          }

          return (
            <Ionicons
              name={iconName}
              size={horizontal ? 20 : 25}
              color={tintColor ? tintColor : undefined}
            />
          );
        }
      })}
      tabBarOptions={{
        activeTintColor: theme.primary500,
        inactiveTintColor: theme.fg300,
        tabStyle: {
          paddingVertical: 5
        }
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{ tabBarLabel: t("tabHome") }}
      />
      <Tab.Screen
        name="Receive"
        component={ReceiveStack}
        options={{ tabBarLabel: t("tabReceive") }}
      />
      <Tab.Screen
        name="Menu"
        component={MenuStack}
        options={{ tabBarLabel: t("tabMenu") }}
      />
    </Tab.Navigator>
  );
};

const SendStack = () => {
  const { t } = useTranslation("MainTabNavigator");

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
        headerBackTitleStyle: {
          color: theme.primary500
        },
        headerTintColor: theme.primary500,
        headerTitleStyle: {
          color: theme.fg100
        }
      }}
    >
      <Stack.Screen
        name="SendSetup"
        component={SendSetupScreen}
        options={{
          title: t("setupTransaction")
        }}
      />
      <Stack.Screen
        name="SendConfirm"
        component={SendConfirmScreen}
        options={{
          title: t("confirmAndSend")
        }}
      />
      <Stack.Screen
        name="Bip70Confirm"
        component={Bip70ConfirmScreen}
        options={{
          title: t("paymentRequest")
        }}
      />
      <Stack.Screen
        name="Bip70Success"
        component={Bip70SuccessScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="SendSuccess"
        component={SendSuccessScreen}
        options={{
          headerShown: false
        }}
      />
    </Stack.Navigator>
  );
};

const MainAppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainAppTabs" component={BottomTabNavigator} />
      <Stack.Screen name="SendStack" component={SendStack} />
      <Stack.Screen
        name="ViewPrivacyPolicy"
        component={ViewPrivacyNoticeScreen}
      />
      <Stack.Screen name="ViewTermsOfUse" component={ViewTermsOfUseScreen} />
    </Stack.Navigator>
  );
};

export default MainAppStack;
