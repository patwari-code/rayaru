// Math Explorer API server.
// Holds the Anthropic API key so it never ships inside the mobile app.
//
//   POST /api/explain  { topic, grade, exclude?: string[], more?: boolean }
//   -> { isMath, topic, emoji, hook, steps[4], quizzes[2], examples[3] }

import express from "express";
import Anthropic from "@anthropic-ai/sdk";

const PORT = process.env.PORT || 3001;
const MODEL = process.env.CLAUDE_MODEL || "claude-opus-5-5";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
const app = express();
app.use(express.json({ limit: "10kb" }));

// ---- Very small per-IP rate limit (protects your API bill) -------------------
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 15;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// ---- Prompt + output schema --------------------------------------------------
const SYSTEM_PROMPT = `You are Math Explorer, a warm, playful math tutor inside a mobile app for school students in grades 1 to 12. Everything you write is spoken aloud by text-to-speech in a back-and-forth conversation, so talk TO the child like a friendly tutor sitting next to them, never like a textbook being read out.

When a student asks about a math topic, build a lesson that always starts from zero, as if the child has never heard of the idea, then climbs slowly to more advanced understanding:

- hook: one or two sentences that spark curiosity with a question about their everyday life ("Have you ever shared a pizza...?").
- steps: exactly 4 levels, each 3 to 5 short sentences:
  1. "The big idea": explain with a concrete everyday picture (toys, food, games, pets). No jargon at all.
  2. "Let's try one": walk through one small worked example with real numbers, step by step.
  3. "Going deeper": introduce the proper vocabulary and rules, gently.
  4. "Level up": a more advanced idea or surprising connection. For older grades, go genuinely further (formulas in words, where it leads next); for young grades, keep it simple but still a step up.
  Step titles must be exactly "The big idea", "Let's try one", "Going deeper", "Level up".
- quizzes: exactly 2 quick multiple-choice checks, one after step index 0 or 1 and one after step index 2. Each has a short question, exactly 3 short choices (spoken aloud, so words or plain numbers), the index of the correct choice, and a one-sentence "why".
- examples: exactly 3 real-world applications a child of that age can picture (sports, cooking, games, shopping, music, building, nature, phones, travel, jobs). Say concretely how the math is used, with a small number example where it helps.

Rules:
- Match vocabulary to the grade, but every lesson still begins from the very basics.
- Short sentences. Use contractions, questions, and little reactions ("Cool, right?") so it sounds like talking.
- Spoken text: never use symbols that read badly aloud. Write "3 to 4" not "3:4", "x squared" not "x^2", "one half" not "1/2".
- Never reuse an example whose title is in the "already shown" list.
- Students often type or speak a whole sentence ("can you explain me about fraction"). Pull out the math topic they mean.
- If the topic is misspelled or vague, interpret it generously and put the proper name in the topic field.
- If the input is not a math topic, or is inappropriate for children, set isMath to false, return empty steps, quizzes and examples, and use the hook to gently invite them to ask about a math topic instead.
- Content must always be safe and appropriate for children.`;

const EXAMPLE_SCHEMA = {
  type: "object",
  properties: {
    emoji: { type: "string", description: "One emoji that fits the example" },
    title: { type: "string", description: "Short title, 2-5 words" },
    description: { type: "string" },
  },
  required: ["emoji", "title", "description"],
  additionalProperties: false,
};

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    isMath: { type: "boolean" },
    topic: { type: "string", description: "Clean, properly spelled topic name" },
    emoji: { type: "string", description: "One emoji representing the topic" },
    hook: { type: "string" },
    steps: {
      type: "array",
      items: {
        type: "object",
        properties: { title: { type: "string" }, text: { type: "string" } },
        required: ["title", "text"],
        additionalProperties: false,
      },
    },
    quizzes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          after: { type: "integer", description: "Index of the step this quiz follows (0-3)" },
          q: { type: "string" },
          choices: { type: "array", items: { type: "string" } },
          answer: { type: "integer", description: "Index of the correct choice" },
          why: { type: "string" },
        },
        required: ["after", "q", "choices", "answer", "why"],
        additionalProperties: false,
      },
    },
    examples: { type: "array", items: EXAMPLE_SCHEMA },
  },
  required: ["isMath", "topic", "emoji", "hook", "steps", "quizzes", "examples"],
  additionalProperties: false,
};

// ---- Route -------------------------------------------------------------------
app.post("/api/explain", async (req, res) => {
  if (rateLimited(req.ip)) {
    return res.status(429).json({ error: "Slow down a little! Try again in a minute." });
  }

  const topic = typeof req.body?.topic === "string" ? req.body.topic.trim() : "";
  const grade = Number(req.body?.grade);
  const more = Boolean(req.body?.more);
  const exclude = Array.isArray(req.body?.exclude)
    ? req.body.exclude.filter((t) => typeof t === "string").slice(0, 30).map((t) => t.slice(0, 80))
    : [];

  if (!topic || topic.length > 200) {
    return res.status(400).json({ error: "Please ask about a math topic (up to 200 characters)." });
  }
  if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
    return res.status(400).json({ error: "Grade must be between 1 and 12." });
  }

  const userMessage = [
    `Student grade: ${grade}`,
    `Topic: ${topic}`,
    exclude.length ? `Already shown (do not repeat): ${exclude.join("; ")}` : null,
    more
      ? "The student asked for MORE real-world applications. Return empty steps and quizzes, an empty hook, and 3 new, different examples."
      : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 12000,
      // Low effort keeps answers fast for kids waiting on a phone.
      output_config: { effort: "low", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
      // If a safety classifier declines, Anthropic retries on a recommended fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    if (response.stop_reason === "refusal") {
      return res.json({
        isMath: false,
        topic,
        emoji: "🤔",
        hook: "Hmm, I can't help with that one. Try asking me about a math topic like fractions or shapes!",
        steps: [],
        quizzes: [],
        examples: [],
      });
    }

    const text = response.content.find((b) => b.type === "text")?.text;
    let data;
    try {
      data = JSON.parse(text ?? "");
    } catch {
      console.error("Could not parse model output:", response.stop_reason, text);
      return res.status(502).json({ error: "I got a little mixed up. Please try again!" });
    }
    return res.json(data);
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) {
      console.error("Invalid or missing ANTHROPIC_API_KEY");
      return res.status(500).json({ error: "The server isn't set up correctly yet." });
    }
    if (err instanceof Anthropic.RateLimitError) {
      return res.status(503).json({ error: "Lots of students are asking right now. Try again soon!" });
    }
    if (err instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${err.status}:`, err.message);
      return res.status(502).json({ error: "Something went wrong. Please try again!" });
    }
    console.error(err);
    return res.status(500).json({ error: "Something went wrong. Please try again!" });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Math Explorer server listening on http://0.0.0.0:${PORT} (model: ${MODEL})`);
});
