import { useEffect, useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { TOPICS, coreQuery, findTopic, suggestTopics, suggestionsFor } from "./src/topics";
import { explainTopic } from "./src/api";
import { cancelListening, startListening, stopListening, useVoiceEvents, voiceSupported } from "./src/voice";
import {
  didYouMeanScript,
  examplesScript,
  feedbackScript,
  getGoodVoices,
  goodbyeScript,
  introScript,
  notHeardScript,
  plainScript,
  quizScript,
  repeatIntro,
  speakScript,
  stepScript,
  stopSpeech,
  voiceSampleScript,
} from "./src/speech";
import { matchChoice, replyIntent } from "./src/intent";
import { type, useTheme, withAlpha } from "./src/theme";
import { Bouncy, Card, EmojiTile, FadeIn, PulseRing, SectionHeader, Skeleton, haptic } from "./src/ui";
import SettingsSheet from "./src/SettingsSheet";
import LessonView from "./src/LessonView";

const PAGE = 3; // real-world examples per round

const store = {
  get: async (k) => {
    try {
      return await AsyncStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => AsyncStorage.setItem(k, String(v)).catch(() => {}),
};

let nextId = 1;
const newId = () => nextId++;

// Order of a lesson: each level, then any quiz that follows it, then real-world examples.
function buildSequence(lesson) {
  const seq = [];
  const placed = new Set();
  lesson.steps.forEach((_, i) => {
    seq.push({ type: "step", i });
    lesson.quizzes.forEach((q, qi) => {
      if (q.after === i && !placed.has(qi)) {
        seq.push({ type: "quiz", qi });
        placed.add(qi);
      }
    });
  });
  lesson.quizzes.forEach((_, qi) => !placed.has(qi) && seq.push({ type: "quiz", qi }));
  seq.push({ type: "examples" });
  return seq;
}

function MainScreen() {
  const { c, isDark } = useTheme();

  // ---- Preferences ---------------------------------------------------------------
  const [grade, setGrade] = useState(5);
  const [voices, setVoices] = useState([]);
  const [voiceId, setVoiceId] = useState(null);
  const [autoRead, setAutoRead] = useState(true);
  const [talkBack, setTalkBack] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ---- Search ----------------------------------------------------------------------
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [didYouMean, setDidYouMean] = useState(null); // { original, question, options }
  const [lastQuestion, setLastQuestion] = useState("");

  // ---- Lesson conversation ------------------------------------------------------------
  const [lesson, setLesson] = useState(null); // { topic, emoji, hook, steps, quizzes, allExamples, shown, source, correctedFrom }
  const [seq, setSeq] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const [feed, setFeed] = useState([]);
  const [awaiting, setAwaiting] = useState(null); // "next" | "quiz" | "more" | null
  const [speakingId, setSpeakingId] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  // ---- Voice input --------------------------------------------------------------------
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const micMode = useRef("off"); // "search" | "answer" | "off"

  const scrollRef = useRef(null);
  const resultsY = useRef(0);
  const lastScript = useRef(null); // { id, segments } — for "say it again"

  // Always-fresh view of state for speech/voice callbacks that fire later.
  const live = useRef({});
  live.current = { awaiting, talkBack, autoRead, lesson, seq, cursor, feed };

  // ---- Load preferences ------------------------------------------------------------
  useEffect(() => {
    (async () => {
      const g = await store.get("grade");
      if (g) setGrade(Number(g));
      const a = await store.get("autoRead");
      if (a !== null) setAutoRead(a === "true");
      const t = await store.get("talkBack");
      if (t !== null) setTalkBack(t === "true");
      const good = await getGoodVoices();
      setVoices(good);
      const saved = await store.get("voice");
      setVoiceId((good.find((v) => v.identifier === saved) ?? good[0])?.identifier ?? null);
    })();
    return () => {
      stopSpeech();
      cancelListening();
    };
  }, []);

  // ---- Speaking ------------------------------------------------------------------------
  // Speak a script for a feed item. When it finishes and we're waiting for the child,
  // start listening so they can simply answer out loud.
  const say = (segments, { id = null, force = false, voice = voiceId, listenAfter = true } = {}) => {
    lastScript.current = { id, segments };
    if (!live.current.autoRead && !force) {
      setSpeakingId(null);
      return;
    }
    cancelListening();
    micMode.current = "off";
    setSpeakingId(id ?? -1);
    speakScript(segments, {
      voice,
      onDone: () => {
        setSpeakingId(null);
        if (listenAfter) listenForReply();
      },
    });
  };

  const stopTalking = () => {
    stopSpeech();
    setSpeakingId(null);
  };

  async function listenForReply() {
    const s = live.current;
    if (!voiceSupported || !s.talkBack || !s.autoRead || !s.awaiting) return;
    micMode.current = "answer";
    setHeard("");
    const ok = await startListening();
    if (!ok) micMode.current = "off";
  }

  const interruptListening = () => {
    if (micMode.current !== "off") cancelListening();
    micMode.current = "off";
    setListening(false);
    setHeard("");
  };

  useVoiceEvents({
    onStart: () => setListening(true),
    onEnd: () => {
      setListening(false);
      if (micMode.current === "answer") micMode.current = "off";
    },
    onResult: (text, isFinal) => {
      if (micMode.current === "answer") {
        setHeard(text);
        if (isFinal && text.trim()) {
          micMode.current = "off";
          stopListening();
          handleSpoken(text.trim());
        }
        return;
      }
      if (micMode.current === "search") {
        setQuery(text);
        if (isFinal && text.trim()) {
          micMode.current = "off";
          ask(text);
        }
      }
    },
    onError: () => {
      setListening(false);
      micMode.current = "off";
    },
  });

  const scrollToResults = () =>
    setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, resultsY.current - 12), animated: true }), 150);
  const scrollToEnd = () => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 250);

  // ---- Lesson flow -------------------------------------------------------------------------
  function startLesson(data, correctedFrom = null) {
    interruptListening();
    stopTalking();
    const l = { ...data, shown: 0, correctedFrom };
    const s = buildSequence(l);
    setDidYouMean(null);
    setLesson(l);
    setSeq(s);
    const hook = { id: newId(), type: "hook" };
    setFeed([hook]);
    haptic.success();
    reveal(0, l, s, [hook], introScript(l.topic, l.hook));
    scrollToResults();
  }

  // Show item k of the sequence and talk about it.
  // baseFeed = null means "append to whatever the feed is right now".
  function reveal(k, l = live.current.lesson, s = live.current.seq, baseFeed = null, prefix = []) {
    const item = s[k];
    if (!item) return;
    setCursor(k);
    const id = newId();
    const append = (entry) => setFeed((prev) => [...(baseFeed ?? prev), entry]);

    if (item.type === "step") {
      append({ id, type: "step", i: item.i });
      setAwaiting("next");
      say([...prefix, ...stepScript(l.steps[item.i], item.i, l.steps.length, l.topic, { firstPrompt: item.i === 0, talkBack: talkBack && voiceSupported })], { id });
    } else if (item.type === "quiz") {
      append({ id, type: "quiz", qi: item.qi, picked: null });
      setAwaiting("quiz");
      say([...prefix, ...quizScript(l.quizzes[item.qi])], { id });
    } else if (item.type === "examples") {
      const items = l.allExamples.slice(0, PAGE);
      setLesson({ ...l, shown: items.length });
      append({ id, type: "examples", items, first: true });
      setAwaiting("more");
      say([...prefix, ...examplesScript(l.topic, items, { first: true })], { id });
    }
    if (k > 0) scrollToEnd();
  }

  function next() {
    interruptListening();
    const { cursor: k, awaiting: a } = live.current;
    if (a !== "next") return;
    reveal(k + 1);
  }

  function repeat() {
    interruptListening();
    const last = lastScript.current;
    if (!last) return;
    say([...repeatIntro(), ...last.segments], { id: last.id, force: true });
  }

  function answerQuiz(qi, picked) {
    interruptListening();
    const { lesson: l, seq: s, cursor: k, feed: f } = live.current;
    const entry = f.find((x) => x.type === "quiz" && x.qi === qi);
    if (!entry || entry.picked != null) return;
    const quiz = l.quizzes[qi];
    const right = picked === quiz.answer;
    right ? haptic.success() : haptic.light();
    setFeed((prev) => prev.map((x) => (x.id === entry.id ? { ...x, picked } : x)));
    setAwaiting("next");
    say(feedbackScript(quiz, picked, s[k + 1]?.type === "examples", l.topic), { id: entry.id });
    scrollToEnd();
  }

  async function showMore() {
    interruptListening();
    stopTalking();
    const l = live.current.lesson;
    if (!l || loadingMore) return;
    setError("");
    let items = l.allExamples.slice(l.shown, l.shown + PAGE);
    let all = l.allExamples;
    if (items.length === 0) {
      setLoadingMore(true);
      try {
        const data = await explainTopic({ topic: l.topic, grade, more: true, exclude: all.map((e) => e.title) });
        items = data.examples ?? [];
        all = [...all, ...items];
      } catch (e) {
        setError(e.message);
        return;
      } finally {
        setLoadingMore(false);
      }
    }
    const id = newId();
    setLesson({ ...l, allExamples: all, shown: l.shown + items.length });
    setFeed((f) => [...f, { id, type: "examples", items, first: false }]);
    setAwaiting("more");
    say(examplesScript(l.topic, items, { first: false }), { id });
    scrollToEnd();
  }

  function finish() {
    interruptListening();
    setFeed((f) => [...f, { id: newId(), type: "done" }]);
    setAwaiting(null);
    setQuery("");
    haptic.success();
    say(goodbyeScript(), { listenAfter: false });
    scrollToEnd();
  }

  // The child answered out loud.
  function handleSpoken(text) {
    const { awaiting: a, lesson: l, feed: f } = live.current;
    setHeard("");
    setFeed((prev) => [...prev, { id: newId(), type: "user", text }]);
    const intent = replyIntent(text);

    if (a === "quiz") {
      const entry = [...f].reverse().find((x) => x.type === "quiz" && x.picked == null);
      const idx = entry ? matchChoice(text, l.quizzes[entry.qi].choices) : -1;
      if (idx >= 0) return answerQuiz(entry.qi, idx);
      if (intent === "repeat") return repeat();
      return say(notHeardScript(), { listenAfter: false });
    }
    if (a === "next") {
      if (intent === "repeat" || intent === "no") return repeat();
      if (intent === "yes") return next();
      return say(notHeardScript(), { listenAfter: false });
    }
    if (a === "more") {
      if (intent === "yes") return showMore();
      if (intent === "no") return finish();
      if (intent === "repeat") return repeat();
      return say(notHeardScript(), { listenAfter: false });
    }
  }

  function toggleAnswerMic() {
    if (listening) return interruptListening();
    stopTalking();
    haptic.light();
    listenForReply();
  }

  // ---- Asking a question ---------------------------------------------------------------------
  function libraryLesson(t) {
    return {
      topic: t.name,
      emoji: t.emoji,
      hook: t.lesson.hook,
      steps: t.lesson.steps,
      quizzes: t.lesson.quizzes,
      allExamples: t.examples,
      source: "library",
      isMath: true,
    };
  }

  async function ask(text = query, { skipSpellCheck = false } = {}) {
    const question = text.trim();
    if (!question || loading) return;
    Keyboard.dismiss();
    interruptListening();
    stopTalking();
    setError("");
    setLesson(null);
    setFeed([]);
    setAwaiting(null);
    setDidYouMean(null);
    setLastQuestion(question);

    // 1) Built-in library (understands full sentences like "can you explain me about fraction").
    const builtIn = findTopic(question);
    if (builtIn) return startLesson(libraryLesson(builtIn));

    // 2) Probably a misspelling → "Did you mean …?"
    if (!skipSpellCheck) {
      const options = suggestTopics(question);
      if (options.length > 0) {
        setDidYouMean({ original: coreQuery(question) || question, question, options });
        say(didYouMeanScript(options.map((t) => t.name)), { force: true, listenAfter: false });
        scrollToResults();
        return;
      }
    }

    // 3) Claude builds a lesson for anything else.
    setLoading(true);
    scrollToResults();
    try {
      const data = await explainTopic({ topic: question, grade });
      if (!data.isMath || !data.steps?.length) {
        setError(data.hook || "Try asking me about a math topic, like fractions or angles!");
        say(plainScript(data.hook || "Try asking me about a math topic, like fractions or angles!"), { listenAfter: false });
        return;
      }
      const core = (coreQuery(question) || question).toLowerCase().replace(/s$/, "");
      const corrected = data.topic.toLowerCase().replace(/s$/, "") !== core && core.split(" ").length <= 3;
      startLesson(
        { ...data, emoji: data.emoji || data.examples?.[0]?.emoji || "✨", allExamples: data.examples ?? [], source: "ai" },
        corrected ? coreQuery(question) || question : null,
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggleSearchMic() {
    if (listening) {
      interruptListening();
      return;
    }
    stopTalking();
    setError("");
    haptic.light();
    micMode.current = "search";
    const ok = await startListening();
    if (!ok) {
      micMode.current = "off";
      setError("Microphone access is off. You can type your question instead.");
    }
  }

  // ---- Settings ------------------------------------------------------------------------------
  const chooseGrade = (g) => {
    setGrade(g);
    store.set("grade", g);
  };
  const chooseVoice = (id) => {
    setVoiceId(id);
    store.set("voice", id);
    say(voiceSampleScript(), { force: true, voice: id, listenAfter: false });
  };
  const chooseAutoRead = (v) => {
    setAutoRead(v);
    store.set("autoRead", v);
    if (!v) {
      stopTalking();
      interruptListening();
    }
  };
  const chooseTalkBack = (v) => {
    setTalkBack(v);
    store.set("talkBack", v);
    if (!v) interruptListening();
  };

  const nextItem = seq[cursor + 1];
  const nextLabel = !nextItem ? "Next" : nextItem.type === "examples" ? "Real-life examples" : nextItem.type === "quiz" ? "Next" : "Next level";
  const hasText = query.trim().length > 0;
  const searchListening = listening && micMode.current === "search";
  const showMic = voiceSupported && !hasText;

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: c.bg }]} edges={["top", "left", "right"]}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
          {/* ---------- Header ---------- */}
          <View style={styles.topBar}>
            <Text style={[type.footnote, styles.brand, { color: c.tint }]}>MATH EXPLORER</Text>
            <Bouncy
              onPress={() => setSettingsOpen(true)}
              style={[styles.gradePill, { backgroundColor: c.card }]}
              accessibilityLabel={`Grade ${grade}. Open settings`}
            >
              <Ionicons name="school" size={15} color={c.tint} />
              <Text style={[type.subhead, { color: c.label, fontWeight: "600" }]}>Grade {grade}</Text>
              <Ionicons name="chevron-down" size={14} color={c.secondary} />
            </Bouncy>
          </View>
          <Text style={[type.largeTitle, { color: c.label, marginTop: 6 }]}>What do you want{"\n"}to explore?</Text>
          <Text style={[type.callout, { color: c.secondary, marginTop: 6 }]}>
            Ask about any math idea. We'll start simple, level up together, and see it in real life.
          </Text>

          {/* ---------- Ask field ---------- */}
          <View
            style={[
              styles.askField,
              { backgroundColor: c.card, borderColor: focused || searchListening ? withAlpha(c.tint, 0.55) : "transparent" },
            ]}
          >
            <Ionicons name={searchListening ? "radio" : "search"} size={20} color={searchListening ? c.red : c.secondary} />
            <TextInput
              style={[type.body, styles.input, { color: c.label }]}
              value={query}
              onChangeText={setQuery}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={searchListening ? "Listening…" : "Try “explain fractions”"}
              placeholderTextColor={searchListening ? c.red : c.tertiary}
              returnKeyType="go"
              onSubmitEditing={() => ask()}
              maxLength={200}
              accessibilityLabel="Ask about a math topic"
            />
            {showMic ? (
              <Bouncy
                onPress={toggleSearchMic}
                hapticStyle="light"
                style={[styles.roundBtn, { backgroundColor: searchListening ? c.red : c.tint }]}
                accessibilityLabel={searchListening ? "Stop listening" : "Ask with your voice"}
              >
                <PulseRing active={searchListening} color={c.red} size={38} />
                <Ionicons name={searchListening ? "stop" : "mic"} size={19} color="#fff" />
              </Bouncy>
            ) : (
              <Bouncy onPress={() => ask()} disabled={!hasText || loading} style={[styles.roundBtn, { backgroundColor: c.tint }]} accessibilityLabel="Explain it">
                <Ionicons name="arrow-up" size={20} color="#fff" />
              </Bouncy>
            )}
          </View>
          {!voiceSupported && (
            <Text style={[type.footnote, { color: c.secondary, marginTop: 8, marginLeft: 4 }]}>
              Tip: tap the 🎤 on your keyboard to ask out loud.
            </Text>
          )}

          {/* ---------- Suggestions ---------- */}
          <SectionHeader style={{ marginTop: 28 }}>Popular in grade {grade}</SectionHeader>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles} style={styles.tilesWrap}>
            {suggestionsFor(grade).map((t) => (
              <Bouncy
                key={t.name}
                onPress={() => {
                  setQuery(t.name);
                  ask(t.name);
                }}
                style={[styles.tile, { backgroundColor: c.card }]}
                accessibilityLabel={`Explore ${t.name}`}
              >
                <EmojiTile emoji={t.emoji} name={t.name} size={42} />
                <Text style={[type.subhead, { color: c.label, fontWeight: "600", marginTop: 10 }]} numberOfLines={2}>
                  {t.name}
                </Text>
              </Bouncy>
            ))}
          </ScrollView>

          {/* ---------- Browse everything (home state) ---------- */}
          {!lesson && !didYouMean && !loading && !error && (
            <FadeIn delay={120}>
              <SectionHeader style={{ marginTop: 12 }}>All topics</SectionHeader>
              <View style={styles.chips}>
                {TOPICS.map((t) => (
                  <Bouncy
                    key={t.name}
                    onPress={() => {
                      setQuery(t.name);
                      ask(t.name);
                    }}
                    style={[styles.chip, { backgroundColor: c.card }]}
                    accessibilityLabel={`Explore ${t.name}`}
                  >
                    <Text style={{ fontSize: 15 }}>{t.emoji}</Text>
                    <Text style={[type.subhead, { color: c.label, fontWeight: "500" }]}>{t.name}</Text>
                  </Bouncy>
                ))}
              </View>
              <Text style={[type.footnote, { color: c.secondary, textAlign: "center", marginTop: 16 }]}>
                Don't see your topic? Just ask. Math Explorer can explain anything in math.
              </Text>
            </FadeIn>
          )}

          {/* ---------- Results ---------- */}
          <View onLayout={(e) => (resultsY.current = e.nativeEvent.layout.y)} style={{ marginTop: 8, gap: 16 }}>
            {!!error && (
              <FadeIn key={`err-${error}`}>
                <Card style={styles.errorCard}>
                  <Ionicons name="cloud-offline" size={28} color={c.orange} />
                  <Text style={[type.callout, { color: c.label, textAlign: "center", marginTop: 8 }]}>{error}</Text>
                  {!!lastQuestion && !lesson && (
                    <Bouncy onPress={() => ask(lastQuestion, { skipSpellCheck: true })} style={[styles.capsule, { backgroundColor: c.tintSoft, marginTop: 14 }]}>
                      <Ionicons name="refresh" size={16} color={c.tint} />
                      <Text style={[type.headline, { color: c.tint }]}>Try again</Text>
                    </Bouncy>
                  )}
                </Card>
              </FadeIn>
            )}

            {didYouMean && (
              <FadeIn key={`dym-${didYouMean.original}`}>
                <Card>
                  <Text style={[type.footnote, { color: c.secondary, textAlign: "center" }]}>I couldn't find “{didYouMean.original}”</Text>
                  <Text style={[type.title2, { color: c.label, textAlign: "center", marginTop: 4 }]}>Did you mean…</Text>
                  <View style={{ gap: 10, marginTop: 16 }}>
                    {didYouMean.options.map((t) => (
                      <Bouncy
                        key={t.name}
                        onPress={() => startLesson(libraryLesson(t), didYouMean.original)}
                        style={[styles.optionRow, { backgroundColor: c.fill }]}
                        accessibilityLabel={`Yes, ${t.name}`}
                      >
                        <EmojiTile emoji={t.emoji} name={t.name} size={36} />
                        <Text style={[type.headline, { color: c.label, flex: 1 }]}>{t.name}</Text>
                        <Ionicons name="chevron-forward" size={18} color={c.tertiary} />
                      </Bouncy>
                    ))}
                  </View>
                  <Bouncy onPress={() => ask(didYouMean.question, { skipSpellCheck: true })} style={{ marginTop: 14, alignSelf: "center", padding: 6 }}>
                    <Text style={[type.subhead, { color: c.tint }]}>No, I meant “{didYouMean.original}”</Text>
                  </Bouncy>
                </Card>
              </FadeIn>
            )}

            {loading && (
              <FadeIn>
                <Card>
                  <View style={styles.row}>
                    <Ionicons name="sparkles" size={20} color={c.tint} />
                    <Text style={[type.headline, { color: c.label }]}>Building your lesson…</Text>
                  </View>
                  <View style={{ marginTop: 16 }}>
                    <Skeleton lines={5} />
                  </View>
                </Card>
              </FadeIn>
            )}

            {lesson && (
              <FadeIn key={`lesson-${lesson.topic}`}>
                <LessonView
                  lesson={lesson}
                  feed={feed}
                  grade={grade}
                  awaiting={awaiting}
                  nextLabel={nextLabel}
                  speakingId={speakingId}
                  listening={listening && micMode.current === "answer"}
                  heard={heard}
                  talkBack={talkBack && autoRead}
                  voiceSupported={voiceSupported}
                  loadingMore={loadingMore}
                  onNext={next}
                  onRepeat={repeat}
                  onAnswer={answerQuiz}
                  onMore={showMore}
                  onFinish={finish}
                  onMic={toggleAnswerMic}
                  onSpeakerToggle={() => (speakingId != null ? stopTalking() : repeat())}
                />
              </FadeIn>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <SettingsSheet
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        grade={grade}
        onGrade={chooseGrade}
        voices={voices}
        voiceId={voiceId}
        onVoice={chooseVoice}
        autoRead={autoRead}
        onAutoRead={chooseAutoRead}
        talkBack={talkBack}
        onTalkBack={chooseTalkBack}
        voiceSupported={voiceSupported}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 60, maxWidth: 720, width: "100%", alignSelf: "center" },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  brand: { fontWeight: "700", letterSpacing: 1.2 },
  gradePill: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999 },
  askField: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 22, paddingLeft: 16, paddingRight: 7, height: 54, borderRadius: 16, borderWidth: 1.5 },
  input: { flex: 1, height: "100%", paddingVertical: 0, ...Platform.select({ web: { outlineStyle: "none" } }) },
  roundBtn: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  tilesWrap: { marginHorizontal: -20 },
  tiles: { gap: 12, paddingHorizontal: 20, paddingBottom: 16, paddingTop: 2 },
  tile: { width: 124, height: 124, borderRadius: 20, padding: 14, justifyContent: "space-between" },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  errorCard: { alignItems: "center" },
  capsule: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999 },
  optionRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 14 },
});
