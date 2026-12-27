// Voice input via expo-speech-recognition.
// That module has native code, so it is NOT in Expo Go. There we fall back gracefully:
// `voiceSupported` is false and the app tells kids to use the keyboard's 🎤 button instead.
import { useEffect, useRef } from "react";

let SpeechRecognition = null;
try {
  // eslint-disable-next-line global-require
  SpeechRecognition = require("expo-speech-recognition").ExpoSpeechRecognitionModule ?? null;
} catch {
  SpeechRecognition = null;
}

export const voiceSupported = SpeechRecognition != null;

/** Start listening. Returns false if permission was denied or voice is unavailable. */
export async function startListening() {
  if (!SpeechRecognition) return false;
  const { granted } = await SpeechRecognition.requestPermissionsAsync();
  if (!granted) return false;
  SpeechRecognition.start({ lang: "en-US", interimResults: true, continuous: false });
  return true;
}

export function stopListening() {
  SpeechRecognition?.stop();
}

/** Stop listening and throw away anything heard. */
export function cancelListening() {
  try {
    SpeechRecognition?.abort();
  } catch {}
}

/**
 * Subscribe to recognition events.
 * handlers: { onStart, onEnd, onResult(text, isFinal), onError(message) }
 */
export function useVoiceEvents(handlers) {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    if (!SpeechRecognition) return undefined;
    const subs = [
      SpeechRecognition.addListener("start", () => ref.current.onStart?.()),
      SpeechRecognition.addListener("end", () => ref.current.onEnd?.()),
      SpeechRecognition.addListener("result", (e) =>
        ref.current.onResult?.(e.results?.[0]?.transcript ?? "", e.isFinal),
      ),
      SpeechRecognition.addListener("error", (e) => ref.current.onError?.(e.message || e.error)),
    ];
    return () => subs.forEach((s) => s.remove());
  }, []);
}
