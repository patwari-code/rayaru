import Constants from "expo-constants";

// Where the Math Explorer server lives.
// 1. If app.json sets expo.extra.apiUrl, use that (for production / a deployed server).
// 2. In development, reuse the computer running `expo start` (same Wi-Fi), port 3001.
function resolveBaseUrl() {
  const configured = Constants.expoConfig?.extra?.apiUrl;
  if (configured) return configured.replace(/\/$/, "");
  const host = Constants.expoConfig?.hostUri?.split(":")[0];
  return `http://${host || "localhost"}:3001`;
}

export const API_URL = resolveBaseUrl();

/**
 * Ask the server (Claude) to explain a topic.
 * @returns {Promise<{isMath:boolean, topic:string, emoji:string, hook:string, steps:{title:string,text:string}[], quizzes:object[], examples:{emoji:string,title:string,description:string}[]}>}
 */
export async function explainTopic({ topic, grade, exclude = [], more = false }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60_000);
  try {
    const res = await fetch(`${API_URL}/api/explain`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, grade, exclude, more }),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again!");
    return data;
  } catch (err) {
    if (err.name === "AbortError") throw new Error("That took too long. Please try again!");
    if (err instanceof TypeError) {
      throw new Error("I can't reach the Math Explorer server. Check your internet and try again.");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
