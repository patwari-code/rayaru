// The interactive lesson: levels appear one at a time like a conversation,
// with quick quizzes, the child's spoken replies, and real-world examples.
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { accentFor, type, useTheme, withAlpha } from "./theme";
import { Bouncy, Card, EmojiTile, FadeIn, PulseRing, SectionHeader, SoundBars } from "./ui";

export default function LessonView({
  lesson,
  feed,
  grade,
  awaiting,
  nextLabel,
  speakingId,
  listening,
  heard,
  talkBack,
  voiceSupported,
  loadingMore,
  onNext,
  onRepeat,
  onAnswer,
  onMore,
  onFinish,
  onMic,
  onSpeakerToggle,
}) {
  const { c, isDark } = useTheme();
  const [accent] = accentFor(lesson.topic);
  const stepsShown = feed.filter((f) => f.type === "step").length;
  const total = lesson.steps.length;
  const speakingAny = speakingId != null;

  return (
    <Card style={{ padding: 0, overflow: "hidden" }}>
      {/* ---------- Hero ---------- */}
      <View style={[styles.hero, { backgroundColor: withAlpha(accent, isDark ? 0.18 : 0.08) }]}>
        <View style={styles.heroTop}>
          <EmojiTile emoji={lesson.emoji} name={lesson.topic} size={60} />
          <View style={{ flex: 1 }}>
            <Text style={[type.title1, { color: c.label }]} numberOfLines={2}>
              {lesson.topic}
            </Text>
            <Text style={[type.footnote, { color: c.secondary, marginTop: 2 }]}>
              Grade {grade} · {lesson.source === "ai" ? "Explained by AI" : "Math Explorer library"}
            </Text>
          </View>
          <Bouncy
            onPress={onSpeakerToggle}
            style={[styles.speaker, { backgroundColor: c.card }]}
            accessibilityLabel={speakingAny ? "Stop talking" : "Say that again"}
          >
            {speakingAny ? <SoundBars color={c.tint} active /> : <Ionicons name="volume-high" size={18} color={c.tint} />}
          </Bouncy>
        </View>

        {total > 0 && (
          <View style={{ marginTop: 16 }}>
            <View style={styles.progressRow}>
              {lesson.steps.map((s, i) => (
                <View
                  key={s.title + i}
                  style={[styles.progressSeg, { backgroundColor: i < stepsShown ? accent : withAlpha(accent, isDark ? 0.25 : 0.18) }]}
                />
              ))}
            </View>
            <Text style={[type.caption, { color: c.secondary, marginTop: 6 }]}>
              {stepsShown >= total ? "All levels complete! 🎉" : `Level ${Math.max(1, stepsShown)} of ${total}`}
            </Text>
          </View>
        )}
      </View>

      <View style={{ padding: 20, paddingTop: 18, gap: 14 }}>
        {!!lesson.correctedFrom && (
          <View style={[styles.note, { backgroundColor: c.fill }]}>
            <Ionicons name="color-wand" size={14} color={c.secondary} />
            <Text style={[type.footnote, { color: c.secondary, flex: 1 }]}>
              Showing {lesson.topic}. You asked about “{lesson.correctedFrom}”.
            </Text>
          </View>
        )}

        {feed.map((item) => (
          <FadeIn key={item.id}>
            <FeedItem item={item} lesson={lesson} speaking={speakingId === item.id} onAnswer={onAnswer} />
          </FadeIn>
        ))}

        {/* ---------- What happens next ---------- */}
        {listening && (
          <FadeIn>
            <View style={[styles.listenPill, { backgroundColor: withAlpha(c.red, 0.1) }]}>
              <View style={styles.dotWrap}>
                <PulseRing active color={c.red} size={10} />
                <View style={[styles.dot, { backgroundColor: c.red }]} />
              </View>
              <Text style={[type.subhead, { color: c.label, flex: 1 }]} numberOfLines={2}>
                {heard
                  ? `“${heard}”`
                  : awaiting === "quiz"
                    ? "Listening… say your answer"
                    : awaiting === "more"
                      ? "Listening… say yes or no"
                      : "Listening… say next or again"}
              </Text>
            </View>
          </FadeIn>
        )}

        {awaiting === "quiz" && !listening && (
          <Text style={[type.footnote, { color: c.secondary, textAlign: "center" }]}>
            {talkBack && voiceSupported ? "Tap an answer, or tap 🎤 and say it" : "Tap the answer you think is right"}
          </Text>
        )}

        {awaiting === "next" && (
          <View style={styles.actions}>
            {talkBack && voiceSupported && <MicButton listening={listening} onPress={onMic} />}
            <Bouncy onPress={onRepeat} style={[styles.btn, { backgroundColor: c.fill, flex: 0.8 }]} accessibilityLabel="Say it again">
              <Ionicons name="refresh" size={17} color={c.label} />
              <Text style={[type.headline, { color: c.label }]}>Again</Text>
            </Bouncy>
            <Bouncy onPress={onNext} style={[styles.btn, { backgroundColor: c.tint, flex: 1.4 }]} accessibilityLabel={nextLabel}>
              <Text style={[type.headline, { color: "#fff" }]}>{nextLabel}</Text>
              <Ionicons name="arrow-forward" size={17} color="#fff" />
            </Bouncy>
          </View>
        )}

        {awaiting === "quiz" && talkBack && voiceSupported && !listening && (
          <View style={{ alignItems: "center" }}>
            <MicButton listening={false} onPress={onMic} />
          </View>
        )}

        {awaiting === "more" && (
          <View style={{ gap: 12, marginTop: 4 }}>
            <Text style={[type.headline, { color: c.label, textAlign: "center" }]}>Want more real-world examples?</Text>
            <View style={styles.actions}>
              {talkBack && voiceSupported && <MicButton listening={listening} onPress={onMic} />}
              <Bouncy onPress={onFinish} style={[styles.btn, { backgroundColor: c.fill }]} accessibilityLabel="No thanks, I'm done">
                <Text style={[type.headline, { color: c.label }]}>I'm done</Text>
              </Bouncy>
              <Bouncy
                onPress={onMore}
                disabled={loadingMore}
                style={[styles.btn, { backgroundColor: c.tint, flex: 1.4 }]}
                accessibilityLabel="Yes, show more examples"
              >
                {loadingMore ? (
                  <Text style={[type.headline, { color: "#fff" }]}>Thinking…</Text>
                ) : (
                  <>
                    <Ionicons name="add-circle" size={18} color="#fff" />
                    <Text style={[type.headline, { color: "#fff" }]}>Show more</Text>
                  </>
                )}
              </Bouncy>
            </View>
          </View>
        )}
      </View>
    </Card>
  );
}

function MicButton({ listening, onPress }) {
  const { c } = useTheme();
  return (
    <Bouncy
      onPress={onPress}
      hapticStyle="light"
      style={[styles.mic, { backgroundColor: listening ? c.red : c.tintSoft }]}
      accessibilityLabel={listening ? "Stop listening" : "Answer with your voice"}
    >
      <PulseRing active={listening} color={c.red} size={52} />
      <Ionicons name={listening ? "stop" : "mic"} size={20} color={listening ? "#fff" : c.tint} />
    </Bouncy>
  );
}

function FeedItem({ item, lesson, speaking, onAnswer }) {
  const { c } = useTheme();
  const [accent] = accentFor(lesson.topic);

  if (item.type === "hook") {
    return (
      <View style={styles.tutorRow}>
        <Text style={{ fontSize: 22 }}>👋</Text>
        <Text style={[type.callout, { color: c.label, flex: 1, fontStyle: "italic" }]}>{lesson.hook}</Text>
        {speaking && <SoundBars color={c.tint} active />}
      </View>
    );
  }

  if (item.type === "step") {
    const step = lesson.steps[item.i];
    return (
      <View style={[styles.step, { borderLeftColor: accent, backgroundColor: speaking ? withAlpha(accent, 0.06) : "transparent" }]}>
        <View style={styles.stepHead}>
          <Text style={[type.caption, { color: accent, fontWeight: "700", letterSpacing: 0.6 }]}>LEVEL {item.i + 1}</Text>
          {speaking && <SoundBars color={accent} active />}
        </View>
        <Text style={[type.title3, { color: c.label, marginTop: 2 }]}>{step.title}</Text>
        <Text style={[type.body, { color: c.label, marginTop: 6 }]}>{step.text}</Text>
      </View>
    );
  }

  if (item.type === "quiz") {
    const quiz = lesson.quizzes[item.qi];
    const answered = item.picked != null;
    const right = answered && item.picked === quiz.answer;
    return (
      <View style={[styles.quiz, { backgroundColor: withAlpha(accent, 0.08) }]}>
        <View style={styles.stepHead}>
          <Text style={[type.caption, { color: accent, fontWeight: "700", letterSpacing: 0.6 }]}>⚡ QUICK QUESTION</Text>
          {speaking && <SoundBars color={accent} active />}
        </View>
        <Text style={[type.headline, { color: c.label, marginTop: 6 }]}>{quiz.q}</Text>
        <View style={{ gap: 8, marginTop: 12 }}>
          {quiz.choices.map((choice, idx) => {
            const isAnswer = idx === quiz.answer;
            const isPicked = idx === item.picked;
            let bg = c.card;
            let fg = c.label;
            let icon = null;
            if (answered && isAnswer) {
              bg = c.green;
              fg = "#fff";
              icon = "checkmark-circle";
            } else if (answered && isPicked) {
              bg = c.red;
              fg = "#fff";
              icon = "close-circle";
            }
            return (
              <Bouncy
                key={choice + idx}
                disabled={answered}
                dimWhenDisabled={false}
                onPress={() => onAnswer(item.qi, idx)}
                style={[styles.choice, { backgroundColor: bg, opacity: answered && !isAnswer && !isPicked ? 0.5 : 1 }]}
                accessibilityLabel={choice}
              >
                <View style={[styles.choiceBadge, { backgroundColor: answered && (isAnswer || isPicked) ? "rgba(255,255,255,0.25)" : c.fill }]}>
                  <Text style={[type.footnote, { color: fg, fontWeight: "700" }]}>{"ABC"[idx]}</Text>
                </View>
                <Text style={[type.callout, { color: fg, flex: 1, fontWeight: "500" }]}>{choice}</Text>
                {icon && <Ionicons name={icon} size={20} color="#fff" />}
              </Bouncy>
            );
          })}
        </View>
        {answered && (
          <FadeIn>
            <Text style={[type.subhead, { color: c.label, marginTop: 12 }]}>
              <Text style={{ fontWeight: "700", color: right ? c.green : c.orange }}>{right ? "Correct! " : "Not quite. "}</Text>
              {quiz.why}
            </Text>
          </FadeIn>
        )}
      </View>
    );
  }

  if (item.type === "user") {
    return (
      <View style={{ alignItems: "flex-end" }}>
        <View style={[styles.userBubble, { backgroundColor: c.tint }]}>
          <Text style={[type.callout, { color: "#fff" }]}>{item.text}</Text>
        </View>
      </View>
    );
  }

  if (item.type === "examples") {
    return (
      <View>
        {item.first && (
          <View style={[styles.stepHead, { marginTop: 6 }]}>
            <SectionHeader style={{ marginLeft: 0, marginBottom: 8 }}>🌍 In the real world</SectionHeader>
            {speaking && <SoundBars color={c.tint} active />}
          </View>
        )}
        <View style={[styles.list, { backgroundColor: c.fill }]}>
          {item.items.map((ex, i) => (
            <FadeIn key={`${ex.title}-${i}`} delay={i * 90}>
              <View style={styles.listRow}>
                <View style={[styles.exEmoji, { backgroundColor: c.card }]}>
                  <Text style={{ fontSize: 22 }}>{ex.emoji}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.headline, { color: c.label }]}>{ex.title}</Text>
                  <Text style={[type.subhead, { color: c.secondary, marginTop: 3 }]}>{ex.description}</Text>
                </View>
              </View>
              {i < item.items.length - 1 && <View style={[styles.listSep, { backgroundColor: c.separator }]} />}
            </FadeIn>
          ))}
        </View>
      </View>
    );
  }

  if (item.type === "done") {
    return (
      <View style={[styles.doneBox, { backgroundColor: withAlpha(c.green, 0.12) }]}>
        <Text style={{ fontSize: 28 }}>🎉</Text>
        <View style={{ flex: 1 }}>
          <Text style={[type.headline, { color: c.label }]}>Great job, explorer!</Text>
          <Text style={[type.subhead, { color: c.secondary }]}>Pick another topic above to keep going.</Text>
        </View>
      </View>
    );
  }

  if (item.type === "tutor") {
    return (
      <View style={styles.tutorRow}>
        <Text style={{ fontSize: 20 }}>💬</Text>
        <Text style={[type.callout, { color: c.secondary, flex: 1 }]}>{item.text}</Text>
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  hero: { padding: 20 },
  heroTop: { flexDirection: "row", alignItems: "center", gap: 14 },
  speaker: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  progressRow: { flexDirection: "row", gap: 6 },
  progressSeg: { flex: 1, height: 6, borderRadius: 3 },
  note: { flexDirection: "row", gap: 6, alignItems: "center", padding: 10, borderRadius: 10 },
  tutorRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  step: { borderLeftWidth: 3, paddingLeft: 14, paddingVertical: 6, paddingRight: 8, borderRadius: 4 },
  stepHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  quiz: { borderRadius: 16, padding: 16 },
  choice: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 12 },
  choiceBadge: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  userBubble: { borderRadius: 18, borderBottomRightRadius: 6, paddingHorizontal: 14, paddingVertical: 9, maxWidth: "80%" },
  list: { borderRadius: 14, overflow: "hidden" },
  listRow: { flexDirection: "row", gap: 14, padding: 14, alignItems: "flex-start" },
  listSep: { height: StyleSheet.hairlineWidth, marginLeft: 68 },
  exEmoji: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  doneBox: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 14 },
  listenPill: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 14 },
  dotWrap: { width: 10, height: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  actions: { flexDirection: "row", gap: 10, alignItems: "center" },
  btn: { flex: 1, height: 52, borderRadius: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 },
  mic: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
});
