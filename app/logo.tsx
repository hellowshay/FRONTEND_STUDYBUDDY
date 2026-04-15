import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";

export default function LogoScreen() {
  const { width } = useWindowDimensions();
  const router = useRouter();

  const logoSize = width * 0.6;

  useEffect(() => {
    console.log("Timer started: 60 seconds remaining...");

    const timer = setTimeout(() => {
      console.log("Timer finished: Moving to login.");
      router.replace("/intro/login");
    }, 4000); // 60,000ms = 1 minute

    return () => {
      console.log("Timer cleared.");
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={[styles.logo, { width: logoSize, height: logoSize }]}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logoContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  logo: {
    maxWidth: 400,
  },
});
