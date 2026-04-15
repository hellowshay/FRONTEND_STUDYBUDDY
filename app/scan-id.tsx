import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  Alert,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// ETO SA PROFILE DOON SA VERIFY
const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const ScanIDScreen = () => {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 50 }}>
          We need your permission to show the camera
        </Text>
        <TouchableOpacity style={styles.scanButton} onPress={requestPermission}>
          <Text style={styles.scanButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/(tabs)/profile")}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan ID</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.textGroup}>
          <Text style={styles.mainTitle}>Scan your ID</Text>
          <Text style={styles.subTitle}>
            Scan your ID info by camera phone{"\n"}& please take it horizontally
          </Text>
        </View>

        {/* SCANNER FRAME */}
        <View style={styles.scannerWrapper}>
          <CameraView style={styles.camera} facing="back">
            <View style={styles.overlay}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              <View style={styles.scanLine} />
            </View>
          </CameraView>
        </View>

        {/* SCAN BUTTON - May marginTop para sa "Medyo Gitna" effect */}
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => Alert.alert("Success", "ID Captured!")}
        >
          <Text style={styles.scanButtonText}>Scan</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    height: 60,
  },
  headerTitle: { fontSize: 16, fontWeight: "600" },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 20,
  },
  textGroup: {
    alignItems: "center",
    marginBottom: 30,
  },
  mainTitle: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subTitle: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
  scannerWrapper: {
    width: "100%",
    height: 300,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  corner: { position: "absolute", width: 45, height: 45, borderColor: "#FFF" },
  topLeft: {
    top: 20,
    left: 20,
    borderLeftWidth: 5,
    borderTopWidth: 5,
    borderTopLeftRadius: 20,
  },
  topRight: {
    top: 20,
    right: 20,
    borderRightWidth: 5,
    borderTopWidth: 5,
    borderTopRightRadius: 20,
  },
  bottomLeft: {
    bottom: 20,
    left: 20,
    borderLeftWidth: 5,
    borderBottomWidth: 5,
    borderBottomLeftRadius: 20,
  },
  bottomRight: {
    bottom: 20,
    right: 20,
    borderRightWidth: 5,
    borderBottomWidth: 5,
    borderBottomRightRadius: 20,
  },
  scanLine: {
    width: "85%",
    height: 3,
    backgroundColor: "#32CD32",
    borderRadius: 2,
  },

  scanButton: {
    backgroundColor: "#1877F2",
    width: "100%",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",

    // ITO ANG GAGALAWIN MO:
    marginTop: 60, // Palakihin para bumaba pa, paliitin para umakyat (e.g. 40 o 80)
  },
  scanButtonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});

export default ScanIDScreen;
