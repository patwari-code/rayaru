// Read-aloud with the best voice on the device and a lively, varied delivery.
import * as Speech from "expo-speech";

// ---------- Voice selection ---------------------------------------------------

// Novelty / robotic voices that ship on Apple devices. Never pick these.
const ROBOTIC = [
  "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "good news", "jester",
  "organ", "superstar", "trinoids", "whisper", "wobble", "zarvox", "fred", "junior", "ralph",
  "kathy", "grandma", "grandpa", "rocko", "shelley", "sandy", "flo", "eddy", "reed", "deranged",
  "hysterical", "pipe organ", "princess",
];

// Known warm, natural-sounding voices (iOS/macOS, Chrome, Edge, Android).
const FAVORITES = [
  "ava", "zoe", "samantha", "allison", "nicky", "evan", "joelle", "noelle", "susan",
  "google us english", "jenny", "aria", "michelle", "ana", "emma",
];

function scoreVoice(v) {
  const name = (v.name || "").toLowerCase();
  const id = (v.identifier || "").toLowerCase();
  const lang = (v.language || "").toLowerCase().replace("_", "-");
  if (!lang.startsWith("en")) return -Infinity;
  if (ROBOTIC.some((r) => name === r || name.startsWith(`${r} `) || name.includes(`(${r}`))) return -Infinity;
  if (id.includes("eloquence") || id.includes("speech.synthesis.voice")) return -Infinity; // old robotic engines

  let score = 0;
  if (lang === "en-us") score += 30;
  else if (["en-gb", "en-au", "en-ca", "en-in", "en-ie", "en-nz"].includes(lang)) score += 15;
  if (v.quality === "Enhanced") score += 60;
  if (/premium|enhanced|neural|natural/.test(name) || /premium|enhanced|neural/.test(id)) score += 80;
  if (/online/.test(name) || /network/.test(id)) score += 40; // Edge online voices, Android network voices
  if (name.startsWith("google")) score += 35; // Chrome's Google voices sound more natural than the default
  if (FAVORITES.some((f) => name.includes(f))) score += 25;
  return score;
}

/** Up to `limit` good English voices, best first. */
export async function getGoodVoices(limit = 6) {
  let voices = [];
  // On web, voices load asynchronously; retry briefly.
  for (let attempt = 0; attempt < 5 && voices.length === 0; attempt++) {
    try {
      voices = await Speech.getAvailableVoicesAsync();
    } catch {
      voices = [];
    }
    if (voices.length === 0) await new Promise((r) => setTimeout(r, 300));
  }
  const seen = new Set();
  return voices
    .map((v) => ({ ...v, score: scoreVoice(v) }))
    .filter((v) => Number.isFinite(v.score))
    .sort((a, b) => b.score - a.score)
    .filter((v) => {
      // keep one entry per display name (some platforms list duplicates)
      const key = friendlyVoiceName(v);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

export function friendlyVoiceName(v) {
  if (!v) return "Default";
  return (v.name || v.identifier)
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s+Online.*$/i, "")
    .replace(/\s*\(.*\)\s*$/, "")
    .replace(/^com\.apple\..*\./, "")
    .trim();
}

// ---------- Conversational scripts --------------------------------------------
// The tutor talks *with* the child: short sentences, little reactions, then a question
// and a pause for their answer. Never one long block of text.

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Each segment: { text, pitch, rate }.
const seg = (text, pitch = 1.0, rate = 1.0) => ({ text, pitch, rate });

/** Split text into sentences (keeps decimals like 2.5 intact) with natural pitch movement. */
function sentences(text, base = 1.0) {
  return text
    .replace(/([.!?])\s+/g, "$1|")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s, i) => {
      if (s.endsWith("?")) return seg(s, base + 0.12, 1.0);
      if (s.endsWith("!")) return seg(s, base + 0.1, 1.03);
      return seg(s, base + (i % 2 ? 0.03 : 0), 1.0); // gentle up-down so it doesn't sound flat
    });
}

const LEVEL_WORDS = ["one", "two", "three", "four", "five", "six"];
const STEP_INTROS = [
  (n, t) => `Okay! Level ${n}. ${t}.`,
  (n, t) => `Here we go, level ${n}. ${t}.`,
  (n, t) => `Level ${n}! ${t}.`,
];
const STEP_PROMPTS_FIRST_TALK = "Does that make sense? Say next when you're ready, or say again and I'll repeat it.";
const STEP_PROMPTS_FIRST_TAP = "Does that make sense? Tap next when you're ready.";
const STEP_PROMPTS = ["Ready for the next level?", "Got it? Shall we keep going?", "Make sense? Want to go further?", "Ready for more?"];
const LAST_STEP_PROMPTS = (t) => [`You did it! Want to see where ${t} shows up in real life?`, `Awesome work! Ready for some real-world examples?`];
const QUIZ_INTROS = ["Quick question!", "Let's check. Quick question!", "Pop quiz time!", "Here's a little challenge!"];
const CORRECT = ["Yes! You got it!", "That's right! Great thinking!", "Correct! You're a natural!", "Woohoo! Exactly right!"];
const WRONG = ["Good try!", "Ooh, close!", "Nice try!"];
const EXAMPLE_INTROS = (t) => [
  `Now for my favorite part. Where do we use ${t} in real life?`,
  `Okay, here's the fun part. Let's find ${t} in the real world!`,
  `Guess what? You use ${t} more than you think. Check these out!`,
];
const LEAD_INS = ["First up!", "Here's another one.", "Ooh, I love this one.", "Check this out!", "And here's a fun one!", "Next up!"];
const MORE_PROMPTS = ["Want to hear more examples?", "Should I tell you some more?", "Want more real-world examples?"];
const MORE_INTROS = ["Yay! Here are some more.", "You got it! More examples coming up.", "Okay, here are a few more!"];
const GOODBYES = [
  "Great job today, explorer! What should we discover next?",
  "You're a math superstar! Pick another topic whenever you're ready.",
  "That was awesome! What do you want to explore next?",
];
const OPENERS = [(t) => `Ooh, ${t}! Great choice!`, (t) => `${t}! I love this one!`, (t) => `Let's explore ${t} together!`];

export function introScript(topic, hook) {
  return [seg(pick(OPENERS)(topic), 1.15, 1.02), ...sentences(hook, 1.04)];
}

export function stepScript(step, index, total, topic, { firstPrompt, talkBack }) {
  const prompt =
    index === total - 1
      ? pick(LAST_STEP_PROMPTS(topic.toLowerCase()))
      : firstPrompt
        ? talkBack
          ? STEP_PROMPTS_FIRST_TALK
          : STEP_PROMPTS_FIRST_TAP
        : pick(STEP_PROMPTS);
  return [
    seg(pick(STEP_INTROS)(LEVEL_WORDS[index] ?? index + 1, step.title), 1.1, 1.02),
    ...sentences(step.text),
    ...sentences(prompt, 1.02),
  ];
}

export function quizScript(quiz) {
  const opts = quiz.choices;
  const list = opts.length > 1 ? `${opts.slice(0, -1).join("? ")}? Or ${opts.at(-1)}?` : opts[0];
  return [seg(pick(QUIZ_INTROS), 1.14, 1.04), ...sentences(quiz.q, 1.02), seg(`Is it ${list}`, 1.1, 0.97)];
}

export function feedbackScript(quiz, picked, nextIsExamples, topic) {
  const right = picked === quiz.answer;
  const first = right ? seg(pick(CORRECT), 1.16, 1.04) : seg(`${pick(WRONG)} The answer is ${quiz.choices[quiz.answer]}.`, 1.06, 1.0);
  const prompt = nextIsExamples ? `Ready to see ${topic.toLowerCase()} in real life?` : pick(STEP_PROMPTS);
  return [first, ...sentences(quiz.why), ...sentences(prompt, 1.02)];
}

export function examplesScript(topic, examples, { first }) {
  const intro = first ? pick(EXAMPLE_INTROS(topic.toLowerCase())) : pick(MORE_INTROS);
  return [
    ...sentences(intro, 1.08),
    ...examples.flatMap((ex, i) => [
      seg(i === 0 && first ? LEAD_INS[0] : pick(LEAD_INS.slice(1)), 1.12, 1.03),
      seg(`${ex.title}.`, 1.05, 0.97),
      ...sentences(ex.description),
    ]),
    seg(pick(MORE_PROMPTS), 1.14, 1.0),
  ];
}

export const goodbyeScript = () => [seg(pick(GOODBYES), 1.12, 1.02)];
export const plainScript = (text) => sentences(text, 1.03);
export const didYouMeanScript = (names) => [
  seg(names.length === 1 ? `Hmm, did you mean ${names[0]}?` : `Hmm, did you mean ${names.slice(0, -1).join(", ")}, or ${names.at(-1)}?`, 1.12, 0.98),
];
export const voiceSampleScript = () => [seg("Hi! I'm your math buddy.", 1.14, 1.02), seg("Let's explore math together!", 1.08, 1.0)];
export const notHeardScript = () => [seg(pick(["Hmm, I didn't quite catch that.", "Oops, I missed that."]), 1.08, 1.0), seg("You can tap a button too!", 1.04, 1.0)];
export const repeatIntro = () => [seg(pick(["Sure! Let me say that again.", "No problem! Here it is again."]), 1.1, 1.02)];

// ---------- Playback ----------------------------------------------------------

/** Speak segments in order with the chosen voice. Calls onDone after the last one (not on stop). */
export function speakScript(segments, { voice, onDone } = {}) {
  Speech.stop();
  const list = segments.filter((s) => s && s.text);
  list.forEach((s, i) => {
    Speech.speak(s.text, {
      language: "en-US",
      voice: voice || undefined,
      pitch: s.pitch,
      rate: s.rate,
      onDone: i === list.length - 1 ? onDone : undefined,
    });
  });
}

export const stopSpeech = () => Speech.stop();
