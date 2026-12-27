// Understand short spoken replies during a lesson: "next", "say it again", "no thanks",
// or a quiz answer like "the second one", "five", or "one half".

const NUMBER_WORDS = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9",
  ten: "10", eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16",
  seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50",
  hundred: "100",
};

const SYNONYMS = { quarter: "fourth", quarters: "fourths", halves: "half", yeah: "yes", yep: "yes" };

const words = (text) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9. ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => SYNONYMS[w] ?? NUMBER_WORDS[w] ?? w);

const has = (ws, list) => list.some((p) => (p.includes(" ") ? ws.join(" ").includes(p) : ws.includes(p)));

const REPEAT = ["again", "repeat", "pardon", "huh", "what", "slower", "confused", "dont understand", "didnt understand", "didnt get", "one more time", "say that"];
const NO = ["no", "nope", "nah", "stop", "done", "finish", "finished", "enough", "bye", "thats all", "im good", "no thanks", "not now"];
const YES = ["yes", "yeah", "yep", "yup", "sure", "ok", "okay", "next", "ready", "continue", "go", "more", "lets go", "got it", "understood", "makes sense", "alright", "please", "cool", "yay"];

/** "repeat" | "no" | "yes" | null */
export function replyIntent(text) {
  const ws = words(text);
  if (ws.length === 0) return null;
  if (has(ws, REPEAT)) return "repeat";
  if (has(ws, NO)) return "no";
  if (has(ws, YES)) return "yes";
  return null;
}

const ORDINALS = [
  ["first", "1st", "option a", "letter a", "option 1", "number 1"],
  ["second", "2nd", "option b", "letter b", "option 2", "number 2", "middle"],
  ["third", "3rd", "option c", "letter c", "option 3", "number 3", "last"],
];

/** Index of the quiz choice the child said, or -1. */
export function matchChoice(text, choices) {
  const said = words(text);
  if (said.length === 0) return -1;
  const saidSet = new Set(said);

  // 1) Best word overlap with a choice ("one half", "5", "the hypotenuse").
  let best = -1;
  let bestScore = 0;
  choices.forEach((choice, i) => {
    const cw = words(choice).filter((w) => !["the", "a", "an", "it", "is", "of"].includes(w));
    if (cw.length === 0) return;
    const hits = cw.filter((w) => saidSet.has(w)).length;
    const score = hits / cw.length;
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  if (bestScore >= 0.5) return best;

  // 2) "the first one", "B", "option 3", "the last one".
  const joined = ` ${said.join(" ")} `;
  const single = said.length === 1 ? said[0] : null; // just "B"
  if (single && ["a", "b", "c"].includes(single)) return Math.min(["a", "b", "c"].indexOf(single), choices.length - 1);
  for (let i = 0; i < Math.min(choices.length, ORDINALS.length); i++) {
    if (ORDINALS[i].some((o) => joined.includes(` ${o} `) || said.join(" ") === o)) {
      return i === 2 ? Math.min(2, choices.length - 1) : i;
    }
  }
  return -1;
}
