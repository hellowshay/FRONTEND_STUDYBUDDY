import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

// ─── ETO BANDA SA LOGIN FOR RATING OF SUBJECT ─────────
// ─── INITIAL DATA ────────────────────────────────────────────────────────────
const INITIAL_COURSES = [
  {
    id: "CC106",
    code: "CC106",
    name: "Application Development and Emerging Technologies",
    recommended: true,
  },
  {
    id: "MS102",
    code: "MS102",
    name: "Quantitative Methods",
    recommended: true,
  },
  { id: "AL101", code: "AL101", name: "Algorithms", recommended: false },
  {
    id: "IAS101",
    code: "IAS101",
    name: "Information Assurance and Security",
    recommended: false,
  },
  {
    id: "SIA2",
    code: "SIA2",
    name: "System Integration Architecture 2",
    recommended: false,
  },
  {
    id: "Ethics",
    code: "Ethics",
    name: "Professional Ethics",
    recommended: false,
  },
];

const STAR_LABELS: Record<number, string> = {
  1: "Slight help needed",
  2: "Some help needed",
  3: "Moderate help needed",
  4: "Much help needed",
  5: "Urgent help needed",
};

const ProfileScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Basic States
  const [isEditing, setIsEditing] = useState(false);
  const [userName, setUserName] = useState("Nath Legaspina");
  const [bio, setBio] = useState(
    "Add a bio to help study partners know you better.",
  );

  // Subjects State (Object structure: { "courseId": rating })
  const [canTeach, setCanTeach] = useState<Record<string, number>>({});
  const [learning, setLearning] = useState<Record<string, number>>({});

  // Personal Info States (HINDI ITO MAWAWALA)
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [birthday, setBirthday] = useState("");

  // Modal & Search States
  const [modalVisible, setModalVisible] = useState(false);
  const [activeType, setActiveType] = useState<"teach" | "learn">("teach");
  const [searchQuery, setSearchQuery] = useState("");
  const [allCourses, setAllCourses] = useState(INITIAL_COURSES);

  // Add Course Modal State
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newCourseCode, setNewCourseCode] = useState("");
  const [newCourseName, setNewCourseName] = useState("");

  // Functions
  const handleRate = (courseId: string, rating: number) => {
    if (activeType === "teach") {
      setCanTeach((prev) => {
        const next = { ...prev };
        if (next[courseId] === rating) delete next[courseId];
        else next[courseId] = rating;
        return next;
      });
    } else {
      setLearning((prev) => {
        const next = { ...prev };
        if (next[courseId] === rating) delete next[courseId];
        else next[courseId] = rating;
        return next;
      });
    }
  };

  const addNewCourse = () => {
    if (!newCourseCode || !newCourseName) return;
    const newEntry = {
      id: newCourseCode + "_" + Date.now(),
      code: newCourseCode.toUpperCase(),
      name: newCourseName,
      recommended: false,
    };
    setAllCourses((prev) => [...prev, newEntry]);
    setNewCourseCode("");
    setNewCourseName("");
    setAddModalVisible(false);
  };

  const getSelectedDisplay = (data: Record<string, number>) => {
    const keys = Object.keys(data);
    if (keys.length === 0) return "Select subjects";
    return keys
      .map((id) => allCourses.find((c) => c.id === id)?.code || id)
      .join(", ");
  };

  const filteredCourses = allCourses.filter(
    (c) =>
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: "#F8FAFF" }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* COVER PHOTO & HEADER (Same as your design) */}
          <View style={styles.coverContainer}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1503264116251-35a269479413",
              }}
              style={styles.coverPhoto}
            />
            <TouchableOpacity
              style={[styles.settingsButton, { top: insets.top + 10 }]}
              onPress={() => router.push("/settings")}
            >
              <Ionicons name="settings-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.newProfileSection,
              {
                alignItems: isEditing ? "center" : "flex-start",
                paddingHorizontal: 25,
                marginTop: -60,
              },
            ]}
          >
            <View style={styles.progressRingContainer}>
              <View style={styles.mainAvatar}>
                <Text style={styles.avatarLetter}>N</Text>
                {isEditing && (
                  <View style={styles.cameraIconBadge}>
                    <Ionicons name="camera" size={14} color="white" />
                  </View>
                )}
              </View>
              <View style={styles.ringPercentageBadge}>
                <Text style={styles.ringPercentageText}>25%</Text>
              </View>
            </View>

            <Text style={styles.newUserName}>{userName}</Text>
            <Text style={styles.newUserId}>22-2757</Text>

            {isEditing && (
              <TouchableOpacity style={styles.verifyBanner}>
                <View style={styles.progressCircle}>
                  <Text style={styles.progressText}>25%</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.verifyTitle}>
                    Verify and Complete your Profile Now
                  </Text>
                  <Text style={styles.verifySub}>
                    Get more exposure when your profile reaches 100%
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            <View style={styles.statsRow}>
              <Text style={styles.matchCount}>
                <Text style={{ fontWeight: "bold" }}>10</Text> Matches
              </Text>
              <TouchableOpacity
                style={[styles.editBtn, isEditing && styles.saveBtn]}
                onPress={() => setIsEditing(!isEditing)}
              >
                <Text style={styles.editBtnText}>
                  {isEditing ? "Save" : "Edit"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ABOUT ME */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <InfoField
              label="Name"
              value={userName}
              onChange={setUserName}
              isEditing={isEditing}
            />
            <InfoField
              label="Self-Introduction"
              value={bio}
              onChange={setBio}
              isEditing={isEditing}
              multiline
            />
          </View>

          {/* SUBJECTS (With your logic) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Subjects</Text>
            <SubjectDisplay
              label="I Can Teach"
              value={getSelectedDisplay(canTeach)}
              isEditing={isEditing}
              onPress={() => {
                setActiveType("teach");
                setModalVisible(true);
              }}
            />
            <SubjectDisplay
              label="I'm Learning"
              value={getSelectedDisplay(learning)}
              isEditing={isEditing}
              onPress={() => {
                setActiveType("learn");
                setModalVisible(true);
              }}
            />
          </View>

          {/* PERSONAL INFO (Safe and sound here!) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Info</Text>
            <InfoField
              label="Address"
              value={address}
              onChange={setAddress}
              isEditing={isEditing}
              placeholder="Not set"
            />
            <InfoField
              label="Gender"
              value={gender}
              onChange={setGender}
              isEditing={isEditing}
              placeholder="Not set"
            />
            <InfoField
              label="Birthday"
              value={birthday}
              onChange={setBirthday}
              isEditing={isEditing}
              placeholder="Not set"
            />
          </View>
        </ScrollView>

        {/* MAIN SUBJECT PICKER MODAL (Yung parang sa Academic Preferences mo) */}
        <Modal visible={modalVisible} animationType="slide">
          <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="chevron-back" size={30} color="black" />
              </TouchableOpacity>
              <Text style={styles.modalHeaderTitle}>
                {activeType === "teach"
                  ? "Subjects I Can Teach"
                  : "Subjects I Need Help With"}
              </Text>
            </View>

            {/* Search and Add Row */}
            <View style={styles.searchRow}>
              <View style={styles.searchBox}>
                <Ionicons name="search" size={18} color="#AAA" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search subject..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
              <TouchableOpacity
                style={styles.addBtnCircle}
                onPress={() => setAddModalVisible(true)}
              >
                <Ionicons name="add" size={28} color="white" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={filteredCourses}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingHorizontal: 20 }}
              renderItem={({ item }) => {
                const rating =
                  activeType === "teach"
                    ? canTeach[item.id] || 0
                    : learning[item.id] || 0;
                return (
                  <View style={styles.courseItem}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.courseCodeText}>{item.code}</Text>
                      <Text style={styles.courseNameText}>{item.name}</Text>
                      <View style={styles.starRow}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <TouchableOpacity
                            key={s}
                            onPress={() => handleRate(item.id, s)}
                          >
                            <Text
                              style={[
                                styles.starIcon,
                                s <= rating
                                  ? styles.starFilled
                                  : styles.starEmpty,
                              ]}
                            >
                              ★
                            </Text>
                          </TouchableOpacity>
                        ))}
                        {rating > 0 && (
                          <Text style={styles.starLabel}>
                            {STAR_LABELS[rating]}
                          </Text>
                        )}
                      </View>
                    </View>
                    {rating > 0 && (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="#4A90E2"
                      />
                    )}
                  </View>
                );
              }}
            />
            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.doneBtnText}>Done</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </Modal>

        {/* ADD NEW COURSE MODAL */}
        <Modal visible={addModalVisible} transparent animationType="fade">
          <View style={styles.addModalOverlay}>
            <View style={styles.addModalBox}>
              <Text style={styles.addModalTitle}>Add New Course</Text>
              <TextInput
                style={styles.addInput}
                placeholder="Course Code (e.g. CC106)"
                value={newCourseCode}
                onChangeText={setNewCourseCode}
              />
              <TextInput
                style={styles.addInput}
                placeholder="Course Name"
                value={newCourseName}
                onChangeText={setNewCourseName}
              />
              <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
                <TouchableOpacity
                  style={[styles.addModalBtn, { backgroundColor: "#EEE" }]}
                  onPress={() => setAddModalVisible(false)}
                >
                  <Text>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.addModalBtn, { backgroundColor: "#4A90E2" }]}
                  onPress={addNewCourse}
                >
                  <Text style={{ color: "white" }}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

// Sub-components
const InfoField = ({
  label,
  value,
  onChange,
  isEditing,
  multiline,
  placeholder,
}: any) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    {isEditing ? (
      <TextInput
        style={styles.inputField}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        placeholder={placeholder}
      />
    ) : (
      <Text style={styles.inputValue}>{value || placeholder}</Text>
    )}
  </View>
);

const SubjectDisplay = ({ label, value, isEditing, onPress }: any) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TouchableOpacity
      disabled={!isEditing}
      onPress={onPress}
      style={[styles.dropdownButton, isEditing && styles.dropdownActive]}
    >
      <Text style={styles.dropdownValue}>{value}</Text>
      {isEditing && <Ionicons name="chevron-down" size={18} color="#4A90E2" />}
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 40 },
  coverContainer: { width: "100%", height: 160 },
  coverPhoto: { width: "100%", height: "100%" },
  settingsButton: {
    position: "absolute",
    right: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 20,
  },
  newProfileSection: { paddingBottom: 10 },
  progressRingContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 10,
    transform: [{ rotate: "-45deg" }],
    borderLeftColor: "#4A90E2",
    borderTopColor: "#E0E0E0",
    borderRightColor: "#E0E0E0",
    borderBottomColor: "#E0E0E0",
  },
  mainAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#8BC34A",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "45deg" }],
  },
  avatarLetter: { color: "white", fontSize: 40, fontWeight: "bold" },
  cameraIconBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#4A90E2",
    padding: 5,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "white",
  },
  ringPercentageBadge: {
    position: "absolute",
    bottom: 1,
    left: -5,
    backgroundColor: "#C9CBCE",
    paddingHorizontal: 6,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "white",
    transform: [{ rotate: "45deg" }],
  },
  ringPercentageText: { fontSize: 9, color: "white", fontWeight: "bold" },
  newUserName: { fontSize: 22, fontWeight: "bold", color: "#000" },
  newUserId: { fontSize: 13, color: "#999", marginBottom: 15 },
  verifyBanner: {
    flexDirection: "row",
    backgroundColor: "#EBF2FF",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
    marginVertical: 15,
    width: "100%",
    borderWidth: 1,
    borderColor: "#D0E1FF",
  },
  progressCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#AEABAB",
    borderLeftColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  progressText: { fontSize: 11, fontWeight: "bold", color: "#4A90E2" },
  verifyTitle: { fontSize: 13, fontWeight: "bold", color: "#4A90E2" },
  verifySub: { fontSize: 9, color: "#7FA9E0" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  matchCount: { fontSize: 15, color: "#333" },
  editBtn: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  saveBtn: { backgroundColor: "#4CAF50" },
  editBtnText: { color: "#fff", fontSize: 13, fontWeight: "bold" },
  section: {
    marginTop: 10,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginHorizontal: 20,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 15 },
  inputContainer: { marginBottom: 15 },
  inputLabel: { fontSize: 12, color: "#BBB", marginBottom: 4 },
  inputValue: { fontSize: 14, color: "#333" },
  inputField: {
    fontSize: 14,
    color: "#4A90E2",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  dropdownActive: { borderBottomColor: "#4A90E2" },
  dropdownValue: { fontSize: 14, color: "#333", flex: 1 },

  // Modal Styles
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  modalHeaderTitle: { fontSize: 18, fontWeight: "bold", marginLeft: 10 },
  searchRow: { flexDirection: "row", padding: 20, gap: 10 },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F4FA",
    borderRadius: 25,
    paddingHorizontal: 15,
  },
  searchInput: { flex: 1, marginLeft: 10, height: 45 },
  addBtnCircle: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
  },
  courseItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  courseCodeText: { fontSize: 16, fontWeight: "bold", color: "#333" },
  courseNameText: { fontSize: 12, color: "#999" },
  starRow: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  starIcon: { fontSize: 20 },
  starFilled: { color: "#4A90E2" },
  starEmpty: { color: "#DDD" },
  starLabel: {
    fontSize: 10,
    color: "#AAA",
    marginLeft: 8,
    fontStyle: "italic",
  },
  doneBtn: {
    margin: 20,
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },
  doneBtnText: { color: "white", fontWeight: "bold", fontSize: 16 },

  // Add Course Modal Styles
  addModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  addModalBox: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
  },
  addModalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  addInput: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  addModalBtn: { flex: 1, padding: 12, borderRadius: 10, alignItems: "center" },
});

export default ProfileScreen;
