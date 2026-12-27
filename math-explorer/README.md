# Math Explorer

A mobile app for iOS and Android that helps students in grades 1 to 12 explore math. A student asks about any topic by typing or speaking. The app reads aloud a grade-appropriate explanation and three real-world applications, then asks *"Do you want more real-world examples?"*

```
math-explorer/
├── app/      Expo (React Native) app that runs on iOS and Android
│   ├── App.js           Main screen: grade picker, ask box, lesson card, read-aloud
│   └── src/
│       ├── topics.js    Built-in library + sentence understanding + spelling help
│       ├── topicsMore.js More topics, up to calculus (38 topics × 6 examples in all)
│       ├── lessons/     4-level lessons + 2 quizzes for every topic (early, middle, advanced)
│       ├── LessonView.js The interactive lesson: levels, quizzes, replies, examples
│       ├── intent.js    Understands spoken replies ("next", "again", quiz answers)
│       ├── theme.js     Apple-style colors (light and dark) and text styles
│       ├── ui.js        Springy buttons, fade-ins, sound bars, haptics
│       ├── SettingsSheet.js  Grade, voice and read-aloud settings
│       ├── speech.js    Read-aloud: best voice on the device, lively delivery
│       ├── api.js       Calls the server for anything not in the library
│       └── voice.js     Voice input (expo-speech-recognition), safe fallback in Expo Go
└── server/   Small Node server that holds the Claude API key
    └── server.js        POST /api/explain → Claude (claude-opus-5-5), JSON output
```

## How a lesson works

Every topic starts from zero and climbs step by step: **The big idea** (no jargon, an everyday picture) → **Let's try one** (a worked example) → **Going deeper** (vocabulary and rules) → **Level up** (advanced ideas and surprising connections). Two quick quiz questions check understanding along the way, and real-world examples come at the end.

The tutor talks *with* the child. It says one level at a time in short sentences, asks "Ready for the next level?", and then listens. The child can answer by tapping, or by saying "next", "again" or a quiz answer like "the second one". Their replies appear as chat bubbles. You can turn this off in Settings with "Talk back with your voice".

## How it answers

1. **Built-in library first.** 38 topics, from addition to calculus, differentiation, integration and trigonometry, answer instantly with no internet. Tapping **Show more** shows the next 3 library examples.
2. **Claude for everything else** (for example "why is a negative times a negative positive?" or the golden ratio), and for more examples once the library runs out. The server tells Claude the student's grade and the examples already shown, so new answers never repeat earlier ones. Non-math or inappropriate questions get a gentle redirect.

Read-aloud uses `expo-speech` (`app/src/speech.js`). It picks the most natural-sounding English voice on the device and skips robotic ones. It also varies pitch and wording ("Ooh, ratio! Great choice!", "Check this out!") so it doesn't sound flat. Kids can choose another voice in **Settings** (tap the Grade button). For the best sound on an iPhone, download **Ava (Premium)** in Settings → Accessibility → Spoken Content → Voices. Turn off silent mode to hear speech.

Full sentences work too: "can you explain me about fraction" finds Fractions. Spelling mistakes are caught on the device ("differntion" and "trionomerty" match): "ration" asks **"Did you mean Ratio?"**, and "fracshuns" or "pythagorus" match too. Topics outside the library are spell-corrected by Claude.

## Run it

### 1. Start the server

```bash
cd server
cp .env.example .env        # then paste your key from console.anthropic.com into .env
npm install
npm start                   # http://0.0.0.0:3001
```

### 2. Start the app

```bash
cd app
npm install
npm start                   # shows a QR code
```

- **Quickest way:** install **Expo Go** from the App Store or Play Store and scan the QR code. Your phone and computer must be on the same Wi-Fi, and the app finds the server automatically. In Expo Go, voice input uses the 🎤 button on the keyboard, because the in-app mic needs native code.
- **Full app with the in-app 🎤 button:** make a development build, either locally with `npm exec -- expo run:ios` (needs Xcode) or `npm exec -- expo run:android` (needs Android Studio), or in the cloud with `npm exec -- eas-cli@latest build --profile development`.

> `npx` is broken on this machine (`~/nodejs/bin/npx` is a copied file instead of a symlink), so use `npm exec --` in place of `npx`.

## Before publishing to the App Store or Play Store

- **Deploy the server** to an HTTPS host (Render, Railway, Fly.io and similar), set `ANTHROPIC_API_KEY` there, and put the URL in `app/app.json` → `expo.extra.apiUrl`. Release builds block plain `http://`.
- **Kids' app rules:** Apple's Kids Category and Google's Families policy have extra privacy requirements. This app stores only the selected grade, on the device, and collects no personal data. You still need a privacy policy, and you must declare that questions are sent to an AI service.
- **Cost:** each Claude answer costs about 1–2 US cents on Claude Opus 5.5 with low effort. Library topics are free. The server allows 15 requests per minute per device. To lower cost, set `CLAUDE_MODEL=claude-haiku-5-5` in `server/.env`.
- Build and submit with EAS: `npm exec -- eas-cli@latest build` and `npm exec -- eas-cli@latest submit`.
