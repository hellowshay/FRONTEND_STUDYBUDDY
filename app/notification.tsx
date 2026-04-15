import { useRouter } from "expo-router"; // Import router para sa navigation
import { BellOff, HeartOff, MessageSquareOff, X } from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Notification {
  id: string;
  type: "Comments" | "New Study Moments" | "Likes";
  user: string;
  avatar: string;
  message: string;
  time: string;
  isRead: boolean;
}

export default function NotificationsScreen() {
  const router = useRouter(); // Initialize router
  const [filter, setFilter] = useState("All");

  // Empty list for "No Data" state testing
  const [notifications] = useState<Notification[]>([]);

  const filters = ["All", "Comments", "New Study Moments", "Likes"];

  const filteredData = notifications.filter((item) =>
    filter === "All" ? true : item.type === filter,
  );

  const renderEmptyState = () => {
    switch (filter) {
      case "Comments":
        return (
          <View style={styles.emptyState}>
            <MessageSquareOff size={50} color="#CCC" />
            <Text style={styles.emptyText}>No comments yet.</Text>
          </View>
        );
      case "Likes":
        return (
          <View style={styles.emptyState}>
            <HeartOff size={50} color="#CCC" />
            <Text style={styles.emptyText}>No likes yet.</Text>
          </View>
        );
      default:
        return (
          <View style={styles.emptyState}>
            <BellOff size={50} color="#CCC" />
            <Text style={styles.emptyText}>No notifications for {filter}.</Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.replace("/(tabs)/study moment")}
            activeOpacity={0.7}
            style={styles.closeButton}
          >
            <X size={28} color="black" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Study Moments Notices</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* FILTER SECTION */}
        <View style={styles.filterContainer}>
          <FlatList
            data={filters}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.filterTab,
                  filter === item && styles.filterTabActive,
                ]}
                onPress={() => setFilter(item)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* NOTIFICATIONS LIST */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={filteredData.length === 0 ? { flex: 1 } : null}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.notiItem}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.notiContent}>
                <Text style={styles.notiText}>
                  <Text style={{ fontWeight: "bold" }}>{item.user}</Text>{" "}
                  {item.message}
                </Text>
                <Text style={styles.notiTime}>{item.time}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  closeButton: {
    padding: 5, // Para mas madaling mapindot
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  filterContainer: {
    paddingVertical: 10,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F0F2F5",
    marginRight: 10,
  },
  filterTabActive: { backgroundColor: "#E0E0E0" },
  filterText: { color: "#999", fontWeight: "600" },
  filterTextActive: { color: "#000" },
  notiItem: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F9F9F9",
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  notiContent: { flex: 1, marginLeft: 15 },
  notiText: { fontSize: 14, color: "#333" },
  notiTime: { fontSize: 12, color: "#AAA", marginTop: 4 },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 100, // Para pantay tignan sa screen
  },
  emptyText: { color: "#999", marginTop: 10, fontSize: 16 },
});
