import { HapticTab } from "@/components/haptic-tab";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform, StyleSheet } from "react-native";

// ─── LAYOUT FOR NAV BAR SA BABA  ─────────
// ─── Exported so message.tsx can restore it exactly when leaving chat ─────────
export const DEFAULT_TAB_BAR_STYLE = {
  position: (Platform.OS === "web" ? "relative" : "absolute") as
    | "absolute"
    | "relative",
  bottom: 0,
  left: 0,
  right: 0,
  height: Platform.OS === "ios" ? 10 : 95,
  paddingBottom: Platform.OS === "ios" ? 30 : 15,
  paddingTop: 10,
  backgroundColor: "#FFFFFF",
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
  borderTopWidth: 0,
  elevation: 20,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: -3 },
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#1877F2",
        tabBarInactiveTintColor: "#B2B2B2",
        tabBarButton: HapticTab,
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -1,
          backgroundColor: "#FFFFFF",
        },
        tabBarStyle: DEFAULT_TAB_BAR_STYLE,
      }}
    >
      {/* 1. MESSAGES */}
      <Tabs.Screen
        name="message"
        options={{
          title: "Messages",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("@/assets/images/message.png")}
              style={[
                styles.customIcon,
                { tintColor: focused ? "#1877F2" : "#B2B2B2" },
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* 2. CONNECT */}
      <Tabs.Screen
        name="connect"
        options={{
          title: "Connect",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("@/assets/images/connect.png")}
              style={[
                styles.customIcon,
                { tintColor: focused ? "#1877F2" : "#B2B2B2" },
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* 3. STUDY MOMENTS */}
      <Tabs.Screen
        name="study moment"
        options={{
          title: "Study Moments",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("@/assets/images/study.png")}
              style={[
                styles.customIcon,
                { tintColor: focused ? "#1877F2" : "#B2B2B2" },
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* 4. PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("@/assets/images/Profile (2).png")}
              style={[
                styles.customIcon,
                { tintColor: focused ? "#1877F2" : "#B2B2B2" },
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* ❌ INALIS NA — ito ang nagdudulot ng error */}
      {/* <Tabs.Screen name="index" options={{ href: null }} /> */}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  customIcon: {
    width: 26,
    height: 26,
  },
});
