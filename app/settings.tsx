import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Animated,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // States for Toggles
  const [showAge, setShowAge] = useState(true);
  const [showOnline, setShowOnline] = useState(true);
  const [showLikes, setShowLikes] = useState(true);
  const [msgAlert, setMsgAlert] = useState(true);
  const [postNotif, setPostNotif] = useState(true);
  const [postLikes, setPostLikes] = useState(true);

  // States for Binding
  const [isGoogleBound, setIsGoogleBound] = useState(true);
  const [isMicrosoftBound, setIsMicrosoftBound] = useState(true); // Ginawa ko munang true para ma-test mo ang unbind

  // Modal States
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<
    "Google" | "Microsoft" | null
  >(null);

  // Function para buksan ang modal depende sa provider
  const openUnbindModal = (provider: "Google" | "Microsoft") => {
    setSelectedProvider(provider);
    setModalVisible(true);
  };

  // Function kapag pinindot ang 'Accept' sa Modal
  const handleConfirmUnbind = () => {
    if (selectedProvider === "Google") {
      setIsGoogleBound(false);
    } else if (selectedProvider === "Microsoft") {
      setIsMicrosoftBound(false);
    }
    setModalVisible(false);
    setSelectedProvider(null);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/profile")}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ACCOUNT SECTION */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBox, { backgroundColor: "#F0E7FF" }]}>
              <Ionicons name="person" size={18} color="#A855F7" />
            </View>
            <Text style={styles.sectionLabel}>Account</Text>
          </View>

          <SettingItem label="StuddyBuddy ID" value="22-2757" />
          <SettingItem label="Email" value="nathlegaspina@gmail.com" />
          <SettingItem
            label="Password"
            isLink
            onPress={() => router.push("/change-password")}
          />

          <Text style={styles.helperText}>
            Bind more login methods to ensure the security of your account
          </Text>

          {/* MICROSOFT BINDING */}
          <SettingItem
            label="Microsoft"
            value={isMicrosoftBound ? "Bound" : "Not Bound"}
            isLink
            onPress={() => {
              if (isMicrosoftBound) {
                openUnbindModal("Microsoft");
              } else {
                setIsMicrosoftBound(true); // Simulates binding
              }
            }}
          />

          {/* GOOGLE BINDING */}
          <SettingItem
            label="Google"
            value={isGoogleBound ? "Bound" : "Not Bound"}
            isLink
            isLast
            onPress={() => {
              if (isGoogleBound) {
                openUnbindModal("Google");
              } else {
                setIsGoogleBound(true); // Simulates binding
              }
            }}
          />
        </View>

        {/* PRIVACY SECTION */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBox, { backgroundColor: "#E0F2FE" }]}>
              <Ionicons name="notifications" size={18} color="#0EA5E9" />
            </View>
            <Text style={styles.sectionLabel}>Privacy</Text>
          </View>

          <SettingToggle
            label="Show Age"
            value={showAge}
            onValueChange={setShowAge}
          />
          <SettingToggle
            label="Show Online Status"
            value={showOnline}
            onValueChange={setShowOnline}
          />
          <SettingToggle
            label="Show My Like Count"
            value={showLikes}
            onValueChange={setShowLikes}
          />
          <SettingItem label="Block List" isLink isLast />
        </View>

        {/* NOTIFICATIONS SECTION */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBox, { backgroundColor: "#E0F2FE" }]}>
              <Ionicons name="information-circle" size={20} color="#0EA5E9" />
            </View>
            <Text style={styles.sectionLabel}>Notifications</Text>
          </View>

          <SettingToggle
            label="New Message Alert"
            value={msgAlert}
            onValueChange={setMsgAlert}
          />
          <SettingToggle
            label="Post Notification"
            value={postNotif}
            onValueChange={setPostNotif}
          />
          <SettingToggle
            label="Post Likes"
            value={postLikes}
            onValueChange={setPostLikes}
            isLast
          />
        </View>

        {/* LOGOUT & DELETE */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => Alert.alert("Logout", "Are you sure?")}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* UNBINDING MODAL (Dynamic para sa Google & Microsoft) */}
      <Modal animationType="fade" transparent={true} visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Unbinding</Text>
            <Text style={styles.modalSubTitle}>
              After unbinding, you will not be able to log in with{" "}
              {selectedProvider}
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalAcceptBtn}
                onPress={handleConfirmUnbind}
              >
                <Text style={styles.modalAcceptText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// COMPONENTS (SettingItem & SettingToggle)
const SettingItem = ({ label, value, isLink, isLast, onPress }: any) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={!onPress}
    style={[styles.itemRow, isLast && { borderBottomWidth: 0 }]}
  >
    <Text style={styles.itemLabel}>{label}</Text>
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {value && (
        <Text
          style={[
            styles.itemValue,
            value === "Bound" ? { color: "#1F2937" } : { color: "#9CA3AF" },
          ]}
        >
          {value}
        </Text>
      )}
      {isLink && <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />}
    </View>
  </TouchableOpacity>
);

const CustomToggle = ({ value, onValueChange }: any) => {
  const animVal = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(animVal, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const translateX = animVal.interpolate({
    inputRange: [0, 1],
    outputRange: [3, 23],
  });
  const trackColor = animVal.interpolate({
    inputRange: [0, 1],
    outputRange: ["#D1D5DB", "#1877F2"],
  });

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={() => onValueChange(!value)}>
      <Animated.View style={[styles.track, { backgroundColor: trackColor }]}>
        <Animated.View
          style={[styles.thumb, { transform: [{ translateX }] }]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const SettingToggle = ({ label, value, onValueChange, isLast }: any) => (
  <View style={[styles.itemRow, isLast && { borderBottomWidth: 0 }]}>
    <Text style={styles.itemLabel}>{label}</Text>
    <CustomToggle value={value} onValueChange={onValueChange} />
  </View>
);

// STYLES
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: 60,
  },
  backButton: { width: 40 },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  scrollContent: { padding: 16 },
  sectionCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  sectionLabel: { fontSize: 16, fontWeight: "600", color: "#1F2937" },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  itemLabel: { fontSize: 14, color: "#374151" },
  itemValue: { fontSize: 14, marginRight: 4 },
  helperText: { fontSize: 11, color: "#9CA3AF", marginVertical: 8 },
  logoutButton: {
    backgroundColor: "#1D75FE",
    borderRadius: 25,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  logoutText: { color: "white", fontSize: 16, fontWeight: "600" },
  deleteButton: { marginTop: 20, alignItems: "center" },
  deleteText: { color: "#9CA3AF", fontSize: 12 },
  track: { width: 50, height: 28, borderRadius: 14, justifyContent: "center" },
  thumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  modalContent: {
    backgroundColor: "white",
    width: "100%",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  modalSubTitle: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 20,
  },
  modalButtons: { flexDirection: "row", width: "100%" },
  modalCancelBtn: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingVertical: 14,
    borderRadius: 25,
    marginRight: 8,
    alignItems: "center",
  },
  modalCancelText: { color: "#1F2937", fontWeight: "600" },
  modalAcceptBtn: {
    flex: 1,
    backgroundColor: "#1D75FE",
    paddingVertical: 14,
    borderRadius: 25,
    marginLeft: 8,
    alignItems: "center",
  },
  modalAcceptText: { color: "white", fontWeight: "600" },
});
