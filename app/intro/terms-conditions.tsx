import Checkbox from "expo-checkbox"; // npx expo install expo-checkbox
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// --- Text Content Constants ---
const TOS_TEXT = `By using StudyBuddy, you agree to the following terms. If you do not agree, please do not use the app.

1. Use of the App
StudyBuddy is a peer learning platform designed strictly for academic support and collaboration among students.

2. Account Responsibility
* You must provide accurate information when creating an account
* Your account is personal—do not share it with others
* You are responsible for all activity under your account

3. User Conduct
You agree *NOT* to:
* Post harmful, offensive, or illegal content
* Harass, bully, or impersonate others
* Share false information or spam
* Use the platform for non-academic or inappropriate purposes

Violation may result in account suspension or removal.

4. Academic Purpose Limitation
StudyBuddy is intended for educational use only. While the platform connects students, it is not designed or intended for dating or personal relationships.

StudyBuddy does not monitor or control all user interactions, and any use of the platform beyond its academic purpose is the sole responsibility of the users involved.

5. Content Ownership
* You own the content you post
* By posting, you allow StudyBuddy to use it to operate and improve the app

6. Privacy
Your data is handled according to our Privacy Policy.

7. Account Verification & Safety
* Users may be required to verify their identity (e.g., student ID)
* We may suspend or remove accounts that violate rules

8. Limitation of Liability
StudyBuddy is not responsible for:
* User behavior or interactions
* Misuse of the platform for non-academic purposes
* Data loss or service interruptions

10. Changes to Terms
We may update these terms. Continued use means you accept the changes.`;

const PRIVACY_TEXT = `StudyBuddy respects your privacy and is committed to protecting your personal information. By using the app, you agree to the terms below.

1. Information We Collect
We may collect:
* Basic account details (name, email, student ID)
* Profile info (subjects, skills, interests)
* Messages and interactions within the app
* Device and usage data (for security and performance)

2. How We Use Your Information
Your information is used to:
* Match you with suitable study partners
* Improve app features and user experience
* Maintain safety and prevent misuse

3. Information Sharing
* Your profile (e.g., name, skills, interests) may be visible to other users
* We do *not sell your personal data*
* Data may only be shared if required by law or for security purposes

4. Data Security
We use security measures to protect your data from unauthorized access, loss, or misuse.

5. Your Rights
You can:
* Edit or delete your profile anytime
* Control what information you share
* Request account deletion

6. User Safety
To ensure a safe environment:
* Users may be required to verify their identity
* Inappropriate behavior can be reported and reviewed

7. Changes to This Policy
We may update this policy. Continued use of the app means you accept the changes.`;

export default function LegalAgreementScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  const [currentStep, setCurrentStep] = useState<"TOS" | "Privacy">("TOS");
  const [isAccepted, setIsAccepted] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  // Logic para ma-detect kung nasa dulo na ng scroll
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    const isCloseToBottom =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom;

    if (isCloseToBottom) {
      setHasScrolledToBottom(true);
    }
  };

  const handleContinue = () => {
    if (currentStep === "TOS") {
      setCurrentStep("Privacy");
      setIsAccepted(false); // Reset checkbox
      setHasScrolledToBottom(false); // Reset scroll detection
      scrollRef.current?.scrollTo({ y: 0, animated: true }); // Back to top
    } else {
      // Kapag tapos na sa Privacy, diretso na sa onboarding
      router.replace("/intro/profile-basic");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {currentStep === "TOS" ? "Terms of Service" : "Privacy Policy"}
        </Text>
      </View>

      {/* Content Area */}
      <ScrollView
        ref={scrollRef}
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.textWrapper}>
          <Text style={styles.appName}>
            StudyBuddy{" "}
            {currentStep === "TOS" ? "Terms of Service" : "Privacy Policy"}
          </Text>
          <Text style={styles.bodyText}>
            {currentStep === "TOS" ? TOS_TEXT : PRIVACY_TEXT}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Area */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.checkboxWrapper,
            !hasScrolledToBottom && { opacity: 0.5 },
          ]}
          onPress={() => hasScrolledToBottom && setIsAccepted(!isAccepted)}
          activeOpacity={0.7}
          disabled={!hasScrolledToBottom}
        >
          <Checkbox
            value={isAccepted}
            onValueChange={setIsAccepted}
            color={isAccepted ? "#4A90E2" : undefined}
            style={styles.checkbox}
            disabled={!hasScrolledToBottom}
          />
          <Text style={styles.checkboxLabel}>
            {hasScrolledToBottom
              ? `I agree to the ${currentStep === "TOS" ? "Terms of Service" : "Privacy Policy"}`
              : "Please scroll to the bottom to accept"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!isAccepted || !hasScrolledToBottom) && styles.buttonDisabled,
          ]}
          disabled={!isAccepted || !hasScrolledToBottom}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>
            {currentStep === "TOS" ? "Next" : "Accept & Finish"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    backgroundColor: "#FFF",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  textWrapper: {
    paddingVertical: 20,
  },
  appName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#000",
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
    textAlign: "left",
  },
  footer: {
    backgroundColor: "#FFF",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    paddingBottom: 30,
  },
  checkboxWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
  },
  checkboxLabel: {
    marginLeft: 12,
    fontSize: 14,
    color: "#555",
    flex: 1,
  },
  button: {
    backgroundColor: "#4A90E2",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: "#BDC3C7",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
