// iOS-style settings sheet: grade grid, voice list, auto-read toggle.
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { type, useTheme } from "./theme";
import { Bouncy, SectionHeader, haptic } from "./ui";
import { friendlyVoiceName } from "./speech";

const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);

export default function SettingsSheet({
  visible,
  onClose,
  grade,
  onGrade,
  voices,
  voiceId,
  onVoice,
  autoRead,
  onAutoRead,
  talkBack,
  onTalkBack,
  voiceSupported,
}) {
  const { c } = useTheme();

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose} transparent={false}>
      <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }} edges={Platform.OS === "ios" ? [] : ["top", "bottom"]}>
        {/* Grabber + nav bar */}
        {Platform.OS === "ios" && <View style={[styles.grabber, { backgroundColor: c.tertiary }]} />}
        <View style={styles.navBar}>
          <View style={{ width: 60 }} />
          <Text style={[type.headline, { color: c.label }]}>Settings</Text>
          <Pressable onPress={onClose} hitSlop={12} style={{ width: 60, alignItems: "flex-end" }} accessibilityRole="button">
            <Text style={[type.headline, { color: c.tint }]}>Done</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          {/* Grade */}
          <SectionHeader>Your grade</SectionHeader>
          <View style={[styles.group, { backgroundColor: c.card, padding: 14 }]}>
            <View style={styles.gradeGrid}>
              {GRADES.map((g) => {
                const active = g === grade;
                return (
                  <Bouncy
                    key={g}
                    onPress={() => onGrade(g)}
                    style={[styles.gradeCell, { backgroundColor: active ? c.tint : c.fill }]}
                    accessibilityLabel={`Grade ${g}`}
                    accessibilityState={{ selected: active }}
                  >
                    <Text style={[type.title3, { color: active ? "#fff" : c.label }]}>{g}</Text>
                  </Bouncy>
                );
              })}
            </View>
          </View>
          <Text style={[type.footnote, styles.footer, { color: c.secondary }]}>
            Explanations and examples are adjusted to your grade.
          </Text>

          {/* Voice */}
          <SectionHeader style={{ marginTop: 24 }}>Read-aloud voice</SectionHeader>
          <View style={[styles.group, { backgroundColor: c.card }]}>
            {voices.length === 0 && (
              <View style={styles.row}>
                <Text style={[type.body, { color: c.secondary }]}>System default</Text>
              </View>
            )}
            {voices.map((v, i) => {
              const selected = v.identifier === voiceId;
              return (
                <Pressable
                  key={v.identifier}
                  onPress={() => {
                    haptic.tap();
                    onVoice(v.identifier);
                  }}
                  style={({ pressed }) => [styles.row, pressed && { backgroundColor: c.fill }]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[type.body, { color: c.label }]}>{friendlyVoiceName(v)}</Text>
                    <Text style={[type.footnote, { color: c.secondary }]}>
                      {v.language}
                      {i === 0 ? " · Recommended" : ""}
                    </Text>
                  </View>
                  {selected && <Ionicons name="checkmark" size={22} color={c.tint} />}
                  {i < voices.length - 1 && <View style={[styles.separator, { backgroundColor: c.separator }]} />}
                </Pressable>
              );
            })}
          </View>
          <Text style={[type.footnote, styles.footer, { color: c.secondary }]}>
            Tap a voice to hear it. For the most natural sound on iPhone, download "Ava (Premium)" in Settings → Accessibility → Spoken Content → Voices.
          </Text>

          {/* Auto read */}
          <View style={[styles.group, { backgroundColor: c.card, marginTop: 24 }]}>
            <View style={styles.row}>
              <Text style={[type.body, { color: c.label, flex: 1 }]}>Read answers aloud</Text>
              <Switch
                value={autoRead}
                onValueChange={(v) => {
                  haptic.tap();
                  onAutoRead(v);
                }}
                trackColor={{ true: c.green }}
              />
            </View>
            {voiceSupported && (
              <>
                <View style={[styles.separator, { backgroundColor: c.separator, position: "relative", left: 0, marginLeft: 16 }]} />
                <View style={styles.row}>
                  <Text style={[type.body, { color: c.label, flex: 1 }]}>Talk back with your voice</Text>
                  <Switch
                    value={talkBack && autoRead}
                    disabled={!autoRead}
                    onValueChange={(v) => {
                      haptic.tap();
                      onTalkBack(v);
                    }}
                    trackColor={{ true: c.green }}
                  />
                </View>
              </>
            )}
          </View>
          <Text style={[type.footnote, styles.footer, { color: c.secondary }]}>
            {voiceSupported
              ? "Math Explorer talks with you step by step. After each part it listens, so you can just say “next”, “again”, or your quiz answer."
              : "Math Explorer talks with you step by step and waits for you before moving on."}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  grabber: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginTop: 6 },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  group: { borderRadius: 12, overflow: "hidden" },
  gradeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "space-between" },
  gradeCell: { width: 64, height: 52, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, minHeight: 52, paddingVertical: 8 },
  separator: { position: "absolute", left: 16, right: 0, bottom: 0, height: StyleSheet.hairlineWidth },
  footer: { marginTop: 8, marginHorizontal: 16 },
});
