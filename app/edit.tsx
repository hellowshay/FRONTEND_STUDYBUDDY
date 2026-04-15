import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
// Corrected import
import { Image as ImageIcon, Paperclip, X } from "lucide-react-native";
// ─── ETO UNG FOR MATCHING PART ─────────
export default function EditScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Load existing text if editing, or empty if new post
  const [editText, setEditText] = useState(
    (params.existingText as string) || "",
  );
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handlePostAction = () => {
    // I-trigger ang modal kapag may laman ang text
    if (editText.trim().length > 0) {
      setShowSaveModal(true);
    }
  };

  const confirmSave = () => {
    // Ipapasa ang bagong text pabalik sa previous screen
    router.setParams({
      updatedText: editText,
      postId: params.postId as string,
    });

    setShowSaveModal(false);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/study moment")}
        >
          <X size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Study Moments</Text>

        {/* POST BUTTON - Inupdate sa BLUE color */}
        <TouchableOpacity
          style={[
            styles.postButton,
            { opacity: editText.trim().length > 0 ? 1 : 0.5 },
          ]}
          onPress={handlePostAction}
          disabled={editText.trim().length === 0}
        >
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.iconPlaceholder}>
          <ImageIcon size={20} color="#CCC" />
        </View>
        <TextInput
          style={styles.input}
          multiline
          autoFocus
          placeholder="What's your study highlight today?"
          placeholderTextColor="#999"
          value={editText}
          onChangeText={setEditText}
        />
      </View>

      {/* Bottom Icons */}
      <View style={styles.footerIcons}>
        <TouchableOpacity>
          <ImageIcon size={28} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginLeft: 20 }}>
          <Paperclip size={28} color="black" />
        </TouchableOpacity>
      </View>

      {/* Modal - Based on your image_89f69c.png */}
      <Modal visible={showSaveModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Save this edit?</Text>

            <TouchableOpacity style={styles.yesButton} onPress={confirmSave}>
              <Text style={styles.yesText}>YES</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.noButton}
              onPress={() => setShowSaveModal(false)}
            >
              <Text style={styles.noText}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  // INUPDATE: Mula gray, ginawang BLUE (Line 128 approx)
  postButton: {
    backgroundColor: "#1877F2", // Blue color
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 20,
  },
  // INUPDATE: Puti na ang text para kitang-kita (Line 134 approx)
  postButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 20,
  },
  iconPlaceholder: {
    marginTop: 5,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    textAlignVertical: "top",
    color: "black",
  },
  footerIcons: {
    flexDirection: "row",
    position: "absolute",
    bottom: 100,
    left: 25,
  },
  // Modal Styles - Sinunod sa image_899463.png
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // Mas dark nang kaunti para lutang ang modal
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
    paddingBottom: 50,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 25,
  },
  yesButton: {
    backgroundColor: "#1877F2",
    width: "100%",
    padding: 15,
    borderRadius: 30, // Mas rounded para sa design mo
    alignItems: "center",
    marginBottom: 12,
  },
  yesText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  noButton: {
    backgroundColor: "#E0E0E0",
    width: "100%",
    padding: 15,
    borderRadius: 30, // Mas rounded
    alignItems: "center",
  },
  noText: {
    color: "#666",
    fontWeight: "bold",
    fontSize: 16,
  },
});
