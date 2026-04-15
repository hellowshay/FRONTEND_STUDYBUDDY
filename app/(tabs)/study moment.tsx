import { useRouter } from "expo-router";
import {
  Bell,
  ChevronLeft,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  PenLine,
  Search,
  Send,
} from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

// ─── STUDY MOMENTS SA NAV BAR OR UNG NEWSFEED ─────────
// --- TYPES ---
interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  time: string;
}

interface SubjectTag {
  name: string;
  proficiency: number; // 1-5, number of green dots
}

interface Post {
  id: string;
  user: string;
  avatar: string;
  knownSubjects: SubjectTag[]; // subjects I'm good at (with dots)
  wantedSubjects: string[]; // subjects I want to learn/exchange
  time: string;
  content: string;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
}

const CURRENT_USER = {
  name: "Nath",
  avatar: "https://i.pravatar.cc/150?u=Nath",
};

// --- SUBJECT TAG COMPONENT ---
function SubjectTagsRow({
  knownSubjects,
  wantedSubjects,
}: {
  knownSubjects: SubjectTag[];
  wantedSubjects: string[];
}) {
  return (
    <View style={tagStyles.row}>
      {/* Known subjects with proficiency dots */}
      {knownSubjects.map((subj, i) => (
        <View key={subj.name} style={tagStyles.subjectBlock}>
          <Text style={tagStyles.subjectName}>{subj.name}</Text>
          <View style={tagStyles.dotsRow}>
            {Array.from({ length: 5 }).map((_, di) => (
              <View
                key={di}
                style={[
                  tagStyles.dot,
                  di < subj.proficiency
                    ? tagStyles.dotFilled
                    : tagStyles.dotEmpty,
                ]}
              />
            ))}
          </View>
        </View>
      ))}

      {/* Separator + wanted subjects */}
      {wantedSubjects.length > 0 && (
        <>
          <Text style={tagStyles.separator}>⇆</Text>
          {wantedSubjects.map((subj) => (
            <View key={subj} style={tagStyles.subjectBlock}>
              <Text style={tagStyles.subjectName}>{subj}</Text>
              <View style={tagStyles.dotsRow}>
                {/* No dots for wanted subjects */}
                <View style={{ height: 5 }} />
              </View>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

const tagStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 2,
  },
  subjectBlock: {
    alignItems: "center",
  },
  subjectName: {
    fontSize: 10,
    color: "#4CAF50",
    fontWeight: "bold",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 2,
    marginTop: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  dotFilled: {
    backgroundColor: "#4CAF50",
  },
  dotEmpty: {
    backgroundColor: "#C8E6C9",
  },
  separator: {
    fontSize: 11,
    color: "#4CAF50",
    fontWeight: "bold",
    marginBottom: 7,
  },
});

export default function App() {
  const router = useRouter();
  const [currentScreen, setCurrentScreen] = useState<"feed" | "details">(
    "feed",
  );
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(
    null,
  );
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>(
    {},
  );
  const [detailCommentText, setDetailCommentText] = useState("");

  const [commentMenuVisible, setCommentMenuVisible] = useState(false);
  const [selectedCommentId, setSelectedCommentId] = useState<string | null>(
    null,
  );
  const [selectedCommentPostId, setSelectedCommentPostId] = useState<
    string | null
  >(null);

  const inputRefs = useRef<Record<string, TextInput | null>>({});

  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      user: "Jordan",
      avatar: "https://i.pravatar.cc/150?u=jordan",
      knownSubjects: [
        { name: "AL101", proficiency: 4 },
        { name: "MS101", proficiency: 5 },
      ],
      wantedSubjects: ["SIA102"],
      time: "10m ago",
      content:
        "Study session sa library later! Sino pwede mag-review ng CC106 with me? 💻✨",
      likes: 12,
      isLiked: true,
      comments: [
        {
          id: "c1",
          user: "Shainne",
          avatar: "https://i.pravatar.cc/150?u=shainne",
          text: "G! What time?",
          time: "2m ago",
        },
      ],
    },
    {
      id: "2",
      user: "Alex",
      avatar: "https://i.pravatar.cc/150?u=alex",
      knownSubjects: [
        { name: "CC106", proficiency: 5 },
        { name: "IT3A", proficiency: 3 },
      ],
      wantedSubjects: ["QCU101"],
      time: "25m ago",
      content:
        "Finally finished our Capstone documentation! Shot na ba? 🍻 Chos, review muna for quiz. 😂",
      likes: 45,
      isLiked: false,
      comments: [],
    },
    {
      id: "3",
      user: "Maria",
      avatar: "https://i.pravatar.cc/150?u=maria",
      knownSubjects: [{ name: "SIA102", proficiency: 4 }],
      wantedSubjects: ["Figma", "UI101"],
      time: "1h ago",
      content:
        "Baka may extra Figma assets kayo for UI design? Pa-share naman po for aming Study Buddy app! 🙏",
      likes: 8,
      isLiked: false,
      comments: [],
    },
    {
      id: "4",
      user: "Ken",
      avatar: "https://i.pravatar.cc/150?u=ken",
      knownSubjects: [{ name: "NET101", proficiency: 2 }],
      wantedSubjects: ["Cisco", "PT201"],
      time: "2h ago",
      content:
        "Packet Tracer is giving me headaches. Bakit ayaw mag-ping ng PC to Server? 😭 #ITLife",
      likes: 20,
      isLiked: false,
      comments: [],
    },
    {
      id: "5",
      user: "Shainne",
      avatar: "https://i.pravatar.cc/150?u=shainne",
      knownSubjects: [
        { name: "ART101", proficiency: 5 },
        { name: "DES202", proficiency: 4 },
      ],
      wantedSubjects: [],
      time: "3h ago",
      content:
        "Look at the mural project we're working on! Napaka-vibrant na ng wall natin. 🎨🖌️",
      likes: 88,
      isLiked: true,
      comments: [],
    },
  ]);

  const activePost = posts.find((p) => p.id === selectedPostId);

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    );
  };

  const handleDeletePost = (id: string) => {
    Alert.alert("Delete Post", "Are you sure you want to delete this post?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setPosts((prev) => prev.filter((p) => p.id !== id));
          if (currentScreen === "details") setCurrentScreen("feed");
        },
      },
    ]);
  };

  const handleToggleCommentBox = (postId: string) => {
    if (activeCommentPostId === postId) {
      setActiveCommentPostId(null);
      Keyboard.dismiss();
    } else {
      setActiveCommentPostId(postId);
      setTimeout(() => {
        inputRefs.current[postId]?.focus();
      }, 100);
    }
  };

  const handleSendInlineComment = (postId: string) => {
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      user: CURRENT_USER.name,
      avatar: CURRENT_USER.avatar,
      text,
      time: "Just now",
    };
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p,
      ),
    );
    setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
    Keyboard.dismiss();
    setActiveCommentPostId(null);
  };

  const handleSendDetailComment = () => {
    const text = detailCommentText.trim();
    if (!text || !selectedPostId) return;
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      user: CURRENT_USER.name,
      avatar: CURRENT_USER.avatar,
      text,
      time: "Just now",
    };
    setPosts((prev) =>
      prev.map((p) =>
        p.id === selectedPostId
          ? { ...p, comments: [...p.comments, newComment] }
          : p,
      ),
    );
    setDetailCommentText("");
    Keyboard.dismiss();
  };

  const handleOpenCommentMenu = (commentId: string, postId: string) => {
    setSelectedCommentId(commentId);
    setSelectedCommentPostId(postId);
    setCommentMenuVisible(true);
  };

  const handleDeleteComment = () => {
    setCommentMenuVisible(false);
    Alert.alert(
      "Delete Comment",
      "Are you sure you want to delete this comment?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setPosts((prev) =>
              prev.map((p) =>
                p.id === selectedCommentPostId
                  ? {
                      ...p,
                      comments: p.comments.filter(
                        (c) => c.id !== selectedCommentId,
                      ),
                    }
                  : p,
              ),
            );
            setSelectedCommentId(null);
            setSelectedCommentPostId(null);
          },
        },
      ],
    );
  };

  const CommentOptionsModal = () => (
    <Modal
      transparent
      visible={commentMenuVisible}
      animationType="fade"
      onRequestClose={() => setCommentMenuVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setCommentMenuVisible(false)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              <TouchableOpacity
                style={styles.modalOption}
                onPress={handleDeleteComment}
              >
                <Text style={styles.modalOptionTextDanger}>Delete Comment</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalOption, styles.modalCancelOption]}
                onPress={() => setCommentMenuVisible(false)}
              >
                <Text style={styles.modalOptionTextCancel}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  // =====================
  //      FEED SCREEN
  // =====================
  if (currentScreen === "feed") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.searchBar}>
              <Search size={20} color="#999" />
              <TextInput placeholder="Search" style={styles.searchInput} />
            </View>
            <TouchableOpacity onPress={() => router.push("/notification")}>
              <Bell size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/edit")}>
              <PenLine size={24} color="black" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => {
              const isCommentOpen = activeCommentPostId === item.id;
              const draft = commentDrafts[item.id] || "";

              return (
                <View style={styles.postCard}>
                  {/* Post Header */}
                  <View style={styles.postHeader}>
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.avatarLarge}
                    />
                    <View style={styles.headerTextInfo}>
                      <Text style={styles.nameText}>{item.user}</Text>
                      {/* ✅ NEW: Subject tags with proficiency dots */}
                      <SubjectTagsRow
                        knownSubjects={item.knownSubjects}
                        wantedSubjects={item.wantedSubjects}
                      />
                    </View>
                    <TouchableOpacity onPress={() => handleDeletePost(item.id)}>
                      <MoreHorizontal size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  {/* Post Content */}
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: "/edit",
                        params: { existingText: item.content },
                      })
                    }
                  >
                    <Text style={styles.postContent}>{item.content}</Text>
                  </TouchableOpacity>

                  {/* Image Placeholder */}
                  <View style={styles.imgPlaceholderLarge}>
                    <ImageIcon color="#CCC" size={40} />
                  </View>

                  {/* Actions */}
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      onPress={() => handleLike(item.id)}
                      style={styles.actionItem}
                    >
                      <Heart
                        size={20}
                        color={item.isLiked ? "#EF4444" : "#666"}
                        fill={item.isLiked ? "#EF4444" : "none"}
                      />
                      <Text
                        style={[
                          styles.actionText,
                          item.isLiked && { color: "#EF4444" },
                        ]}
                      >
                        {item.likes}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => handleToggleCommentBox(item.id)}
                      style={styles.actionItem}
                    >
                      <MessageCircle
                        size={20}
                        color={isCommentOpen ? "#3B82F6" : "#999"}
                      />
                      <Text
                        style={[
                          styles.actionText,
                          isCommentOpen && { color: "#3B82F6" },
                        ]}
                      >
                        {item.comments.length}
                      </Text>
                    </TouchableOpacity>

                    {item.comments.length > 0 && (
                      <TouchableOpacity
                        onPress={() => {
                          setSelectedPostId(item.id);
                          setCurrentScreen("details");
                        }}
                        style={styles.viewAllBtn}
                      >
                        <Text style={styles.viewAllText}>
                          View all {item.comments.length} comment
                          {item.comments.length > 1 ? "s" : ""}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  {/* Comments Preview */}
                  {item.comments.length > 0 && (
                    <View style={styles.commentPreviewSection}>
                      {item.comments.slice(-2).map((c) => (
                        <View key={c.id} style={styles.commentPreviewRow}>
                          <Image
                            source={{ uri: c.avatar }}
                            style={styles.avatarXSmall}
                          />
                          <View style={styles.commentBubble}>
                            <Text style={styles.commentBubbleUser}>
                              {c.user}
                            </Text>
                            <Text style={styles.commentBubbleText}>
                              {c.text}
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() => handleOpenCommentMenu(c.id, item.id)}
                            hitSlop={{
                              top: 10,
                              bottom: 10,
                              left: 10,
                              right: 10,
                            }}
                          >
                            <MoreHorizontal size={16} color="#CCC" />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Inline Comment Input */}
                  {isCommentOpen && (
                    <View style={styles.inlineCommentBox}>
                      <Image
                        source={{ uri: CURRENT_USER.avatar }}
                        style={styles.avatarXSmall}
                      />
                      <TextInput
                        ref={(ref) => {
                          inputRefs.current[item.id] = ref;
                        }}
                        style={styles.inlineCommentInput}
                        placeholder="Write a comment..."
                        placeholderTextColor="#AAA"
                        value={draft}
                        onChangeText={(text) =>
                          setCommentDrafts((prev) => ({
                            ...prev,
                            [item.id]: text,
                          }))
                        }
                        multiline
                        returnKeyType="send"
                        onSubmitEditing={() => handleSendInlineComment(item.id)}
                      />
                      <TouchableOpacity
                        onPress={() => handleSendInlineComment(item.id)}
                        disabled={!draft.trim()}
                      >
                        <Send
                          size={20}
                          color={draft.trim() ? "#3B82F6" : "#CCC"}
                        />
                      </TouchableOpacity>
                    </View>
                  )}

                  <View style={styles.line} />
                </View>
              );
            }}
          />
        </View>
        <CommentOptionsModal />
      </SafeAreaView>
    );
  }

  // =====================
  //    DETAILS SCREEN
  // =====================
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <View style={styles.detailsHeader}>
            <TouchableOpacity
              onPress={() => setCurrentScreen("feed")}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <ChevronLeft size={28} color="black" />
            </TouchableOpacity>
            <Text style={styles.detailsTitle}>Details</Text>
            <TouchableOpacity
              onPress={() => activePost && handleDeletePost(activePost.id)}
            >
              <MoreHorizontal size={24} color="black" />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            {activePost && (
              <View style={styles.postCard}>
                <View style={styles.postHeader}>
                  <Image
                    source={{ uri: activePost.avatar }}
                    style={styles.avatarLarge}
                  />
                  <View style={styles.headerTextInfo}>
                    <Text style={styles.nameText}>{activePost.user}</Text>
                    <SubjectTagsRow
                      knownSubjects={activePost.knownSubjects}
                      wantedSubjects={activePost.wantedSubjects}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "/edit",
                      params: { existingText: activePost.content },
                    })
                  }
                >
                  <Text style={styles.postContent}>{activePost.content}</Text>
                </TouchableOpacity>

                <View style={styles.imgPlaceholderLarge}>
                  <ImageIcon color="#CCC" size={40} />
                </View>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => handleLike(activePost.id)}
                    style={styles.actionItem}
                  >
                    <Heart
                      size={20}
                      color={activePost.isLiked ? "#EF4444" : "#666"}
                      fill={activePost.isLiked ? "#EF4444" : "none"}
                    />
                    <Text
                      style={[
                        styles.actionText,
                        activePost.isLiked && { color: "#EF4444" },
                      ]}
                    >
                      {activePost.likes}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.line} />
                <Text style={styles.commentTitleSection}>
                  Comments ({activePost.comments.length})
                </Text>

                {activePost.comments.length === 0 ? (
                  <Text style={styles.noCommentsText}>
                    Wala pang comments. Maging una! 💬
                  </Text>
                ) : (
                  activePost.comments.map((c) => (
                    <View key={c.id} style={styles.commentItem}>
                      <Image
                        source={{ uri: c.avatar }}
                        style={styles.avatarSmall}
                      />
                      <View style={styles.commentContent}>
                        <Text style={styles.commentUser}>{c.user}</Text>
                        <Text style={styles.commentText}>{c.text}</Text>
                        <Text style={styles.commentTime}>{c.time}</Text>
                      </View>
                      <TouchableOpacity
                        onPress={() =>
                          handleOpenCommentMenu(c.id, activePost.id)
                        }
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <MoreHorizontal size={18} color="#999" />
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </View>
            )}
          </ScrollView>

          <View style={styles.bottomInputRow}>
            <Image
              source={{ uri: CURRENT_USER.avatar }}
              style={styles.avatarSmallInput}
            />
            <TextInput
              placeholder="Write a comment..."
              style={styles.messageInput}
              value={detailCommentText}
              onChangeText={setDetailCommentText}
              placeholderTextColor="#999"
              multiline
              returnKeyType="send"
              onSubmitEditing={handleSendDetailComment}
            />
            <TouchableOpacity
              onPress={handleSendDetailComment}
              disabled={detailCommentText.trim().length === 0}
            >
              <Send
                size={24}
                color={detailCommentText.trim().length > 0 ? "#3B82F6" : "#CCC"}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
      <CommentOptionsModal />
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
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F0F2F5",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 40,
    alignItems: "center",
  },
  searchInput: { flex: 1, marginLeft: 8, color: "black" },
  postCard: { padding: 15 },
  postHeader: { flexDirection: "row", alignItems: "center" },
  avatarLarge: { width: 50, height: 50, borderRadius: 25 },
  headerTextInfo: { marginLeft: 12, flex: 1 },
  nameText: { fontSize: 16, fontWeight: "bold" },
  postContent: { fontSize: 13, marginVertical: 12, color: "black" },
  imgPlaceholderLarge: {
    width: "100%",
    height: 180,
    backgroundColor: "#F2F2F2",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  actionRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 15,
    alignItems: "center",
  },
  actionItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionText: { fontSize: 14, color: "#666" },
  viewAllBtn: { marginLeft: "auto" },
  viewAllText: { fontSize: 12, color: "#3B82F6", fontWeight: "600" },
  line: { height: 1, backgroundColor: "#EEE", marginTop: 15 },
  commentPreviewSection: { marginTop: 10, gap: 8 },
  commentPreviewRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  avatarXSmall: { width: 28, height: 28, borderRadius: 14, marginTop: 2 },
  commentBubble: {
    flex: 1,
    backgroundColor: "#F0F2F5",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  commentBubbleUser: { fontSize: 12, fontWeight: "700", color: "#333" },
  commentBubbleText: { fontSize: 13, color: "#444", marginTop: 1 },
  inlineCommentBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 8,
  },
  inlineCommentInput: {
    flex: 1,
    minHeight: 38,
    maxHeight: 100,
    backgroundColor: "#F0F2F5",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 13,
    color: "black",
  },
  detailsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  detailsTitle: { fontSize: 18, fontWeight: "bold" },
  commentTitleSection: { fontWeight: "bold", marginBottom: 15, marginTop: 15 },
  noCommentsText: {
    color: "#AAA",
    fontSize: 13,
    textAlign: "center",
    marginVertical: 20,
  },
  commentItem: {
    flexDirection: "row",
    marginBottom: 18,
    alignItems: "flex-start",
  },
  avatarSmall: { width: 35, height: 35, borderRadius: 17.5 },
  avatarSmallInput: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginRight: 10,
  },
  commentContent: { flex: 1, marginLeft: 10 },
  commentUser: { fontSize: 11, color: "#AAA" },
  commentText: { fontSize: 14, fontWeight: "bold", marginTop: 2 },
  commentTime: { fontSize: 9, color: "#AAA", marginTop: 3 },
  bottomInputRow: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    backgroundColor: "white",
    paddingBottom: Platform.OS === "ios" ? 30 : 12,
  },
  messageInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: "#F0F2F5",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    color: "black",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    paddingTop: 12,
    paddingHorizontal: 20,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#DDD",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  modalOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  modalCancelOption: { borderBottomWidth: 0, marginTop: 4 },
  modalOptionTextDanger: {
    fontSize: 16,
    color: "#EF4444",
    fontWeight: "600",
    textAlign: "center",
  },
  modalOptionTextCancel: { fontSize: 16, color: "#666", textAlign: "center" },
});
