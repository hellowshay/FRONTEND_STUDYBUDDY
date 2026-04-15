import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  C,
  PrimaryButton,
  ProgressHeader,
  s,
  T,
} from "../../components/AuthShared";

// --- Constants ---
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TIMES = [
  "Morning (6AM-12PM)",
  "Afternoon (12PM-6PM)",
  "Evening (6PM-10PM)",
  "Late Night (10PM+)",
];

// --- Updated DropdownPicker for Multiple or Single Selection ---
function DropdownPicker({
  label,
  value, // String for single, Array for multiple
  options,
  onSelect,
  error,
  isMultiple = false,
}: {
  label: string;
  value: string | string[];
  options: string[];
  onSelect: (v: any) => void;
  error?: string;
  isMultiple?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  // Helper para malaman kung selected ang isang option
  const isSelected = (opt: string) => {
    if (isMultiple && Array.isArray(value)) {
      return value.includes(opt);
    }
    return value === opt;
  };

  // Display text para sa dropdown button
  const getDisplayText = () => {
    if (isMultiple && Array.isArray(value)) {
      return value.length > 0 ? value.join(", ") : "Select Days";
    }
    return value || "Select Time";
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={T.label}>{label}</Text>
      <TouchableOpacity
        style={[s.dropdown, error ? s.dropdownError : {}]}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text
          style={
            (isMultiple ? value.length > 0 : value)
              ? s.dropdownTextSelected
              : s.dropdownText
          }
          numberOfLines={1}
        >
          {getDisplayText()}
        </Text>
        <Text style={s.dropdownArrow}>›</Text>
      </TouchableOpacity>
      {error ? <Text style={T.error}>{error}</Text> : null}

      <Modal visible={visible} transparent animationType="fade">
        <TouchableOpacity
          style={s.overlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={s.modalBox}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 15,
              }}
            >
              <Text style={[s.modalTitle, { marginBottom: 0 }]}>{label}</Text>
              {isMultiple && (
                <TouchableOpacity onPress={() => setVisible(false)}>
                  <Text style={{ color: C.primaryMid, fontWeight: "bold" }}>
                    Done
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <ScrollView>
              {options.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={s.option}
                  onPress={() => {
                    if (isMultiple && Array.isArray(value)) {
                      // Toggle logic para sa multiple selection
                      if (value.includes(opt)) {
                        onSelect(value.filter((i) => i !== opt));
                      } else {
                        onSelect([...value, opt]);
                      }
                    } else {
                      // Single selection logic
                      onSelect(opt);
                      setVisible(false);
                    }
                  }}
                >
                  <Text
                    style={[
                      s.optionText,
                      isSelected(opt) && s.optionTextSelected,
                    ]}
                  >
                    {opt}
                  </Text>
                  {isSelected(opt) && (
                    <Text style={{ color: C.primaryMid, fontSize: 16 }}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

export default function ProfileAvailabilityScreen() {
  const router = useRouter();

  // Gawing Array ang days para sa multiple picks
  const [days, setDays] = useState<string[]>([]);
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<{ days: string; time: string }>({
    days: "",
    time: "",
  });

  const validate = () => {
    const newErrors = { days: "", time: "" };
    let isValid = true;

    // Check kung may laman ang array ng days
    if (days.length === 0) {
      newErrors.days = "Please select at least one study day";
      isValid = false;
    }
    if (!time) {
      newErrors.time = "Please select preferred study time";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  return (
    <SafeAreaView style={s.screen}>
      <ProgressHeader step={4} totalSteps={5} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[s.container, { paddingBottom: 48 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={T.heading}>Availability Schedule</Text>
          <Text style={T.subheading}>
            Select all the days you are available to study. This helps us match
            you better with study buddies.
          </Text>

          {/* Multiple Selection Dropdown */}
          <DropdownPicker
            label="Preferred Study Days (Multiple)"
            value={days}
            options={DAYS}
            isMultiple={true}
            onSelect={(v) => {
              setDays(v);
              setErrors((p) => ({ ...p, days: "" }));
            }}
            error={errors.days}
          />

          {/* Single Selection Dropdown */}
          <DropdownPicker
            label="Preferred Study Time"
            value={time}
            options={TIMES}
            onSelect={(v) => {
              setTime(v);
              setErrors((p) => ({ ...p, time: "" }));
            }}
            error={errors.time}
          />

          <View style={{ marginTop: 4 }}>
            <PrimaryButton
              label="Next"
              onPress={() => {
                if (validate()) router.push("/intro/profile-picture");
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
