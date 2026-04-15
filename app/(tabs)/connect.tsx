import { LinearGradient } from "expo-linear-gradient";
import { X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

// ─── TYPES ──────────────────────────────────────────────────────────────────

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  headerTitle: TextStyle;
  card: ViewStyle;
  closeButton: ViewStyle;
  textContainer: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  matchContainer: ViewStyle;
  avatar: ViewStyle;
  userAvatar: ViewStyle;
  targetAvatar: ViewStyle;
  avatarText: TextStyle;
  lineContainer: ViewStyle;
  targetWrapper: ViewStyle;
  pulseCircle: ViewStyle;
  successAvatarCircle: ViewStyle;
  buddyName: TextStyle;
  tag: ViewStyle;
  tagText: TextStyle;
  connectBtn: ViewStyle;
  cancelBtn: ViewStyle;
}

// ─── RIPPLE COMPONENT ────────────────────────────────────────────────────────

const RippleCircle = ({ delay }: { delay: number }) => {
  const sharedValue = useSharedValue(0);
  useEffect(() => {
    sharedValue.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration: 3000 }), -1, false),
    );
  }, [delay, sharedValue]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(sharedValue.value, [0, 1], [1, 2.5]) }],
    opacity: interpolate(sharedValue.value, [0, 0.5, 1], [0.6, 0.3, 0]),
  }));
  return <Animated.View style={[styles.pulseCircle, animatedStyle]} />;
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

const StudyBuddyMatch: React.FC = () => {
  const [phase, setPhase] = useState<"searching" | "matched">("searching");

  // TIMER LOGIC: 5 seconds bago lumabas ang match
  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("matched");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Study Buddy</Text>
      </View>

      <LinearGradient colors={["#5D9FFF", "#225DA5"]} style={styles.card}>
        <TouchableOpacity style={styles.closeButton} activeOpacity={0.7}>
          <X color="white" size={28} />
        </TouchableOpacity>

        {phase === "searching" ? (
          <View style={{ flex: 1 }}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>Quick Match!</Text>
              <Text style={styles.subtitle}>
                Searching for your ideal study buddy...
              </Text>
            </View>

            <View style={styles.matchContainer}>
              <View style={[styles.avatar, styles.userAvatar]}>
                <Text style={styles.avatarText}>N</Text>
              </View>
              <View style={styles.lineContainer}>
                <Svg height="40" width="80" viewBox="0 0 80 40">
                  <Path
                    d="M 0 20 L 30 20 L 35 10 L 45 30 L 50 20 L 80 20"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
              <View style={styles.targetWrapper}>
                <RippleCircle delay={0} />
                <RippleCircle delay={750} />
                <RippleCircle delay={1500} />
                <RippleCircle delay={2250} />
                <LinearGradient
                  colors={["#4facfe", "#00f2fe"]}
                  style={[styles.avatar, styles.targetAvatar]}
                >
                  <Text style={styles.avatarText}>?</Text>
                </LinearGradient>
              </View>
            </View>
          </View>
        ) : (
          <View style={{ flex: 1, alignItems: "center" }}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>Matching Success</Text>
              <Text style={styles.subtitle}>
                We found your ideal study buddy! 🎉
              </Text>
            </View>

            <View style={styles.successAvatarCircle}>
              {/* FIXED PATH: Lumabas ng (tabs) at app folder */}
              <Image
                source={require("../../assets/images/buddy-profile.png")}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.buddyName}>Red</Text>

            <View style={{ flexDirection: "row", gap: 8, marginBottom: 30 }}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>21 yrs Old</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Teaching CC106</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.connectBtn} activeOpacity={0.8}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Connect
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setPhase("searching")}
            >
              <Text style={{ color: "white" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
};

// ─── STYLES ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create<Styles>({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    position: "absolute",
    top: 35,
    left: 0,
    right: 0,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  card: {
    height: "84%",
    width: "100%",
    position: "absolute",
    bottom: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
    overflow: "hidden",
  },
  closeButton: { width: 40, height: 40, marginTop: 10 },
  textContainer: { alignItems: "center", marginTop: -15 },
  title: { color: "white", fontSize: 26, fontWeight: "bold" },
  subtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
  },
  matchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  userAvatar: { backgroundColor: "#8BC34A" },
  targetAvatar: { elevation: 10 },
  avatarText: { color: "white", fontSize: 45, fontWeight: "600" },
  lineContainer: { marginHorizontal: 1 },
  targetWrapper: { justifyContent: "center", alignItems: "center" },
  pulseCircle: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  successAvatarCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    overflow: "hidden",
    borderWidth: 4,
    borderColor: "white",
    marginTop: 30,
    marginBottom: 15,
  },
  buddyName: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  tag: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagText: { color: "white", fontSize: 12 },
  connectBtn: {
    backgroundColor: "#3D8EF0",
    width: "80%",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 10,
    marginTop: 20,
  },
  cancelBtn: {
    backgroundColor: "rgba(0,0,0,0.1)",
    width: "80%",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
  },
});

export default StudyBuddyMatch;
