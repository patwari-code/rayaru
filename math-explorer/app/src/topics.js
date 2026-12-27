import { MORE_TOPICS } from "./topicsMore";
import { LESSONS } from "./lessons";

// Built-in topic library. Answers instantly and works offline.
// Anything not found here falls back to the Claude-powered server.
//
// Each topic: name, aliases (extra words kids might say), minGrade (for suggestion chips),
// explainYoung (grades 1-5, optional), explain (grades 6-12 or everyone), examples (shown 3 at a time).
// Text is read aloud, so avoid symbols like ":" or "^".

const BASE_TOPICS = [
  {
    name: "Addition",
    aliases: ["add", "adding", "plus", "sum"],
    minGrade: 1,
    explain:
      "Addition means putting groups together to find how many there are in all. If you have 3 apples and get 2 more, you add them to get 5 apples.",
    examples: [
      { emoji: "🛒", title: "Shopping totals", description: "At the store, the cashier adds up the price of everything in your cart. A 2 dollar juice plus a 3 dollar sandwich costs 5 dollars." },
      { emoji: "⚽", title: "Keeping score", description: "In a game, each goal or point gets added to your team's score, so you always know who is winning." },
      { emoji: "🎂", title: "Party planning", description: "If 6 friends and 4 cousins are coming to your party, you add them to know you need 10 cupcakes." },
      { emoji: "📚", title: "Reading goals", description: "Reading 10 pages on Monday and 15 on Tuesday adds up to 25 pages. Adding helps you track progress." },
      { emoji: "🪙", title: "Piggy bank savings", description: "Every time you put coins in your piggy bank, you add to your savings until you have enough for a toy." },
      { emoji: "🚗", title: "Road trips", description: "If a trip is 20 miles to grandma's and 15 more miles to the lake, adding tells you the whole trip is 35 miles." },
    ],
  },
  {
    name: "Multiplication",
    aliases: ["multiply", "multiplying", "times", "times tables", "product"],
    minGrade: 2,
    explain:
      "Multiplication is a fast way to add the same number again and again. 4 times 3 means 4 groups of 3, which makes 12.",
    examples: [
      { emoji: "🍕", title: "Pizza slices", description: "If you order 3 pizzas and each has 8 slices, 3 times 8 tells you there are 24 slices to share." },
      { emoji: "🎟️", title: "Buying tickets", description: "Movie tickets cost 9 dollars each. For 4 people, 4 times 9 equals 36 dollars." },
      { emoji: "🥚", title: "Egg cartons", description: "A carton holds 12 eggs. A baker with 5 cartons has 5 times 12, which is 60 eggs." },
      { emoji: "🌱", title: "Garden rows", description: "A garden with 6 rows of 7 carrot plants has 6 times 7, which is 42 plants, without counting each one." },
      { emoji: "⏰", title: "Weekly time", description: "Practicing piano 20 minutes a day for 7 days is 7 times 20, which equals 140 minutes a week." },
      { emoji: "🦵", title: "Counting legs", description: "A farmer with 9 chickens knows there are 9 times 2, which is 18 chicken legs. Spiders have 8 legs each!" },
    ],
  },
  {
    name: "Fractions",
    aliases: ["fraction", "half", "halves", "quarter", "numerator", "denominator"],
    minGrade: 1,
    explainYoung:
      "A fraction is a part of something whole. If you cut a sandwich into 2 equal pieces, each piece is one half.",
    explain:
      "A fraction shows part of a whole. The bottom number, called the denominator, says how many equal parts the whole is split into, and the top number, the numerator, says how many parts you have. Three fourths means 3 out of 4 equal parts.",
    examples: [
      { emoji: "🍰", title: "Sharing food", description: "When you cut a cake into 8 equal slices and eat 2, you ate two eighths, which is the same as one fourth, of the cake." },
      { emoji: "🧁", title: "Baking recipes", description: "Recipes use fractions like one half cup of sugar or three quarters teaspoon of salt to get the amounts just right." },
      { emoji: "🕒", title: "Telling time", description: "A quarter past 3 means one fourth of an hour, which is 15 minutes, after 3 o'clock. Half an hour is 30 minutes." },
      { emoji: "🎵", title: "Music notes", description: "In music, a half note lasts half as long as a whole note, and a quarter note lasts one fourth as long." },
      { emoji: "⛽", title: "Gas gauge", description: "A car's fuel gauge shows fractions like one half or one quarter so drivers know how much gas is left." },
      { emoji: "🏀", title: "Sports stats", description: "If a player makes 3 out of 5 shots, three fifths of their shots went in. Coaches use this to see who is shooting well." },
    ],
  },
  {
    name: "Decimals",
    aliases: ["decimal", "decimal point", "tenths", "hundredths"],
    minGrade: 4,
    explain:
      "A decimal is another way to write a part of a whole using a dot called the decimal point. The digits after the point show tenths, hundredths, and so on. 0.5 is five tenths, which is the same as one half.",
    examples: [
      { emoji: "💵", title: "Money", description: "Prices like 4.99 dollars use decimals. The numbers after the point are cents, so 4.99 means 4 dollars and 99 cents." },
      { emoji: "🏃", title: "Race times", description: "Sprinters are timed to the hundredth of a second, like 9.58 seconds. Tiny decimal differences decide who wins." },
      { emoji: "🌡️", title: "Body temperature", description: "A thermometer might read 98.6 degrees. The decimal helps doctors notice small changes that matter." },
      { emoji: "📏", title: "Measuring", description: "A carpenter might measure a board as 1.25 meters long. Decimals give more exact measurements than whole numbers." },
      { emoji: "⛽", title: "Gas prices", description: "Gas stations show prices like 3.459 dollars per gallon, and the pump multiplies that by how many gallons you buy." },
      { emoji: "🎮", title: "Game ratings", description: "Apps and games are rated like 4.7 out of 5 stars, which is the average of many people's ratings." },
    ],
  },
  {
    name: "Percentage",
    aliases: ["percent", "percentages", "percentage", "%"],
    minGrade: 5,
    explain:
      "A percentage means out of 100. 25 percent means 25 out of every 100, which is the same as one fourth. Percentages make it easy to compare amounts of different sizes.",
    examples: [
      { emoji: "🏷️", title: "Store discounts", description: "A 20 percent off sale on a 50 dollar pair of shoes saves you 10 dollars, so you pay 40 dollars." },
      { emoji: "🔋", title: "Phone battery", description: "Your phone shows battery as a percentage. At 50 percent, it has half its charge left." },
      { emoji: "📝", title: "Test scores", description: "Getting 18 out of 20 questions right is 90 percent. Percentages let you compare tests with different numbers of questions." },
      { emoji: "🌧️", title: "Weather forecasts", description: "A 70 percent chance of rain means it's pretty likely to rain, so you might want an umbrella." },
      { emoji: "🍽️", title: "Restaurant tips", description: "People often leave a 15 or 20 percent tip. On a 40 dollar meal, 20 percent is 8 dollars." },
      { emoji: "📥", title: "Download progress", description: "When a game downloads, the percentage bar shows how much is done. At 75 percent, three quarters has finished." },
    ],
  },
  {
    name: "Ratio",
    aliases: ["ratios", "proportion", "proportions"],
    minGrade: 5,
    explainYoung:
      "A ratio compares two amounts. If there are 2 dogs and 3 cats, the ratio of dogs to cats is 2 to 3.",
    explain:
      "A ratio compares two quantities to show how much of one there is for each amount of the other. If a class has 12 girls and 10 boys, the ratio of girls to boys is 12 to 10, which simplifies to 6 to 5.",
    examples: [
      { emoji: "🍋", title: "Mixing lemonade", description: "A recipe might say 1 cup of lemon juice for every 4 cups of water. That 1 to 4 ratio keeps the taste the same whether you make a glass or a whole pitcher." },
      { emoji: "🗺️", title: "Map scales", description: "A map might use a ratio where 1 inch equals 10 miles. If two towns are 3 inches apart on the map, they're 30 miles apart in real life." },
      { emoji: "🚲", title: "Bike gears", description: "Bike gears use ratios between the front and back wheels' teeth. A low ratio makes climbing hills easier, and a high ratio helps you go fast on flat roads." },
      { emoji: "🎨", title: "Mixing paint", description: "Painters mix colors in ratios, like 2 parts blue to 1 part yellow, to make the exact same shade of green every time." },
      { emoji: "📺", title: "Screen shapes", description: "TVs and phones have aspect ratios like 16 to 9, which tells you how wide the screen is compared to how tall." },
      { emoji: "👩‍🏫", title: "Classroom planning", description: "Schools may aim for 1 teacher for every 20 students. This ratio helps them decide how many teachers to hire." },
    ],
  },
  {
    name: "Area",
    aliases: ["areas", "square units", "square feet", "square meters"],
    minGrade: 3,
    explain:
      "Area is how much flat space a shape covers. For a rectangle, you multiply the length by the width. A rug 3 feet long and 2 feet wide covers 6 square feet.",
    examples: [
      { emoji: "🏠", title: "Buying carpet", description: "To carpet a bedroom that is 12 feet by 10 feet, you need 120 square feet of carpet." },
      { emoji: "🎨", title: "Painting walls", description: "Painters find the area of walls to figure out how many cans of paint to buy, since each can covers a certain area." },
      { emoji: "🌾", title: "Farming", description: "Farmers measure the area of their fields to know how many seeds to plant and how much water they need." },
      { emoji: "🍫", title: "Chocolate bars", description: "A chocolate bar with 4 rows of 6 squares has an area of 24 squares. Bigger area means more chocolate!" },
      { emoji: "📱", title: "Screen size", description: "Two tablets can have very different areas. A bigger screen area shows more of your game or video." },
      { emoji: "🏟️", title: "Sports fields", description: "Groundskeepers use the area of a soccer field to know how much grass seed and fertilizer to spread." },
    ],
  },
  {
    name: "Perimeter",
    aliases: ["perimeters", "distance around", "border"],
    minGrade: 3,
    explain:
      "Perimeter is the distance all the way around the outside of a shape. You find it by adding up the lengths of every side. A square with sides of 5 feet has a perimeter of 20 feet.",
    examples: [
      { emoji: "🐕", title: "Building a fence", description: "To fence a yard that is 30 feet by 20 feet, you add all four sides to know you need 100 feet of fence." },
      { emoji: "🖼️", title: "Picture frames", description: "A frame maker measures the perimeter of a painting to know how much wood to cut for the frame." },
      { emoji: "🏃", title: "Running laps", description: "Running once around a track or a field means you ran its perimeter. Coaches use this to plan distances." },
      { emoji: "🎀", title: "Decorating", description: "To put ribbon around the edge of a bulletin board, you need ribbon as long as its perimeter." },
      { emoji: "🌻", title: "Garden borders", description: "Gardeners measure the perimeter of a flower bed to buy the right amount of edging stones." },
      { emoji: "🏊", title: "Pool safety", description: "Pools need safety fences around them. The perimeter tells builders how much fencing to order." },
    ],
  },
  {
    name: "Angles",
    aliases: ["angle", "degrees", "right angle", "acute", "obtuse", "protractor"],
    minGrade: 4,
    explain:
      "An angle is the amount of turn between two lines that meet at a point. We measure angles in degrees. A right angle, like the corner of a book, is 90 degrees, and a full turn is 360 degrees.",
    examples: [
      { emoji: "🛹", title: "Skateboard tricks", description: "A 180 means the skater turns halfway around, and a 360 is a full spin. Those numbers are angles in degrees." },
      { emoji: "🏀", title: "Shooting hoops", description: "Basketball players shoot at an angle of about 45 to 55 degrees to give the ball the best chance of going in." },
      { emoji: "🏗️", title: "Building ramps", description: "Wheelchair ramps must have a gentle angle, only a few degrees, so they are safe and easy to roll up." },
      { emoji: "🍕", title: "Pizza slices", description: "Cutting a pizza into 8 equal slices makes each slice's point an angle of 45 degrees, since 360 divided by 8 is 45." },
      { emoji: "🎱", title: "Playing pool", description: "Pool players aim using angles. A ball bounces off the side at the same angle it hits it." },
      { emoji: "🪜", title: "Ladder safety", description: "A ladder should lean at about 75 degrees against a wall. Too steep or too flat, and it could slip." },
    ],
  },
  {
    name: "Average",
    aliases: ["averages", "mean", "arithmetic mean"],
    minGrade: 5,
    explain:
      "The average, also called the mean, is a single number that represents a group of numbers. You add all the numbers together, then divide by how many numbers there are. The average of 4, 6, and 8 is 18 divided by 3, which is 6.",
    examples: [
      { emoji: "📝", title: "Report cards", description: "Your grade in a class is often the average of all your test and homework scores." },
      { emoji: "⚾", title: "Batting average", description: "A baseball player's batting average shows how often they get a hit. More hits per try means a higher average." },
      { emoji: "🌡️", title: "Weather", description: "Weather reporters talk about the average temperature for a month, so you know what to expect and when something is unusually hot." },
      { emoji: "🚗", title: "Gas mileage", description: "Cars show average miles per gallon, which helps drivers know how far they can go before filling up." },
      { emoji: "😴", title: "Sleep tracking", description: "Smartwatches show your average sleep each week. If it's below 9 hours, a kid might need an earlier bedtime." },
      { emoji: "🎮", title: "Gaming stats", description: "Games show your average score per match so you can see whether you're getting better over time." },
    ],
  },
  {
    name: "Probability",
    aliases: ["chance", "odds", "likelihood", "likely"],
    minGrade: 5,
    explain:
      "Probability is how likely something is to happen, from 0, meaning impossible, to 1, meaning certain. When you flip a coin, the probability of heads is one half, because 1 out of 2 outcomes is heads.",
    examples: [
      { emoji: "🌦️", title: "Weather forecasts", description: "Meteorologists use probability to say things like a 30 percent chance of rain, based on how often similar weather brought rain before." },
      { emoji: "🎲", title: "Board games", description: "When you roll a die, each number has a 1 in 6 chance. Knowing this helps you plan your moves." },
      { emoji: "🏥", title: "Medicine", description: "Doctors use probability to decide which treatments are most likely to work for a patient." },
      { emoji: "🚗", title: "Car insurance", description: "Insurance companies use probability to estimate how likely accidents are and set prices." },
      { emoji: "🃏", title: "Card games", description: "In a deck of 52 cards, the chance of drawing a heart is 13 out of 52, which is one fourth." },
      { emoji: "⚽", title: "Sports predictions", description: "Sports analysts use probability to predict which team is more likely to win based on past games." },
    ],
  },
  {
    name: "Negative Numbers",
    aliases: ["negative number", "negatives", "integers", "below zero", "minus numbers"],
    minGrade: 6,
    explain:
      "Negative numbers are numbers less than zero. On a number line they sit to the left of zero. Minus 5 is 5 steps below zero, and it is smaller than minus 2.",
    examples: [
      { emoji: "❄️", title: "Cold temperatures", description: "When it's very cold, the temperature can drop below zero, like minus 10 degrees. That's 10 degrees colder than zero." },
      { emoji: "🏦", title: "Bank accounts", description: "If you spend more money than you have, your bank balance becomes negative. Minus 20 dollars means you owe 20 dollars." },
      { emoji: "🤿", title: "Below sea level", description: "Divers and maps use negative numbers for depth. A diver at minus 30 feet is 30 feet below the ocean's surface." },
      { emoji: "🛗", title: "Elevator floors", description: "Some buildings label basement floors with negative numbers, like minus 1 and minus 2, for levels below the ground floor." },
      { emoji: "⛳", title: "Golf scores", description: "In golf, a score of minus 3 means the player took 3 fewer shots than expected. Lower is better!" },
      { emoji: "📉", title: "Stock market", description: "When a stock loses value, the change is shown as a negative number, like minus 2 percent." },
    ],
  },
  {
    name: "Exponents",
    aliases: ["exponent", "powers", "power", "squared", "cubed", "indices"],
    minGrade: 7,
    explain:
      "An exponent tells you how many times to multiply a number by itself. 2 to the power of 3 means 2 times 2 times 2, which equals 8. Exponents are a short way to write very large or very small numbers.",
    examples: [
      { emoji: "🦠", title: "Bacteria growth", description: "Some bacteria double every 20 minutes. After 1 hour, one becomes 2 to the power of 3, which is 8. Exponents help scientists predict growth." },
      { emoji: "💾", title: "Computer storage", description: "Computers count in powers of 2. A kilobyte is 2 to the power of 10, which is 1024 bytes." },
      { emoji: "💰", title: "Compound interest", description: "Savings that grow by a percentage each year use exponents. Money left in the bank grows faster over time because of them." },
      { emoji: "🌌", title: "Space distances", description: "Astronomers write huge distances with exponents. The Sun is about 1.5 times 10 to the power of 8 kilometers from Earth." },
      { emoji: "📱", title: "Viral videos", description: "If each person shares a video with 3 friends, after 5 rounds it could reach 3 to the power of 5, which is 243 people." },
      { emoji: "🔊", title: "Sound loudness", description: "The decibel scale uses exponents. A sound 10 decibels louder is actually 10 times more intense." },
    ],
  },
  {
    name: "Pythagorean Theorem",
    aliases: ["pythagoras", "pythagorean", "pythagoras theorem", "a squared plus b squared", "hypotenuse", "right triangle"],
    minGrade: 8,
    explain:
      "The Pythagorean theorem says that in a right triangle, the two shorter sides squared and added together equal the longest side, called the hypotenuse, squared. In words, a squared plus b squared equals c squared. A triangle with sides 3 and 4 has a hypotenuse of 5.",
    examples: [
      { emoji: "🪜", title: "Ladder length", description: "To reach a window 12 feet high with the ladder's base 5 feet from the wall, you need a 13 foot ladder, because 5 squared plus 12 squared is 13 squared." },
      { emoji: "📺", title: "TV sizes", description: "A 50 inch TV is measured corner to corner. That diagonal is the hypotenuse of the triangle formed by the screen's width and height." },
      { emoji: "🧭", title: "Navigation", description: "If a boat sails 6 miles east and 8 miles north, it's 10 miles from where it started in a straight line." },
      { emoji: "⚾", title: "Baseball throws", description: "Bases are 90 feet apart, so a catcher's throw from home to second base is about 127 feet, found using the theorem." },
      { emoji: "🏗️", title: "Square corners", description: "Builders use the 3, 4, 5 rule. If the sides measure 3 and 4 and the diagonal measures 5, the corner is a perfect right angle." },
      { emoji: "🎮", title: "Video games", description: "Games use the theorem to calculate the distance between characters, to check whether an enemy is close enough to attack." },
    ],
  },
  {
    name: "Linear Equations",
    aliases: ["linear equation", "equations", "solving equations", "slope", "y = mx + b", "straight line", "linear"],
    minGrade: 8,
    explain:
      "A linear equation describes a relationship that changes at a steady rate, and its graph is a straight line. It is often written as y equals m x plus b, where m is the rate of change, called the slope, and b is the starting amount.",
    examples: [
      { emoji: "🚕", title: "Taxi fares", description: "A taxi charges 3 dollars to start plus 2 dollars per mile. The cost equals 2 times miles plus 3, which is a linear equation." },
      { emoji: "📱", title: "Phone plans", description: "A plan costing 20 dollars a month plus 5 dollars per extra gigabyte follows a linear equation, so you can predict your bill." },
      { emoji: "💼", title: "Hourly pay", description: "Earning 15 dollars an hour means pay equals 15 times hours. Double the hours and you double the pay." },
      { emoji: "🌡️", title: "Temperature conversion", description: "Fahrenheit equals 1.8 times Celsius plus 32. This linear equation converts any temperature." },
      { emoji: "🏋️", title: "Gym memberships", description: "A gym with a 50 dollar sign-up fee and 25 dollars a month lets you compare total costs with another gym using equations." },
      { emoji: "🚰", title: "Filling a pool", description: "If a hose adds 10 gallons every minute, the water in the pool grows in a straight line over time." },
    ],
  },
];

const BASE_EMOJI = {
  Addition: "➕",
  Multiplication: "✖️",
  Fractions: "🍕",
  Decimals: "💵",
  Percentage: "💯",
  Ratio: "⚖️",
  Area: "🟩",
  Perimeter: "🚧",
  Angles: "🧭",
  Average: "🧮",
  Probability: "🎲",
  "Negative Numbers": "🌡️",
  Exponents: "🚀",
  "Pythagorean Theorem": "📏",
  "Linear Equations": "📈",
};

export const TOPICS = [...BASE_TOPICS.map((t) => ({ emoji: BASE_EMOJI[t.name] ?? "✨", ...t })), ...MORE_TOPICS]
  .map((t) => ({ ...t, lesson: LESSONS[t.name] }))
  .sort((a, b) => a.minGrade - b.minGrade);

// ---------------------------------------------------------------------------
// Understanding free-form questions
// "can you explain me about fraction" -> fraction -> Fractions
// ---------------------------------------------------------------------------

// Words that carry no topic meaning. (Deliberately excludes math words like "mean", "range", "times".)
const STOP = new Set(
  `a an the and or but so if then than that this these those it its is are was were be been am
   i im me my mine we us our you your u ya they them he she his her
   can could would will should shall may might must do does did doing done have has had
   please pls plz hey hi hello ok okay um uh hmm like just really very also too much many lot lots
   what whats which who whom whose why when where how hows
   explain explaining explanation describe tell telling teach teaching show showing give giving
   help understand understanding learn learning know knowing study studying talk talking say
   want wanna wish need let lets get got find out more again little bit something anything thing things
   about of in on at by for from with into to up as
   concept concepts idea ideas meaning definition define topic topics lesson subject chapter
   math maths mathematics mathematical
   real world life everyday daily use uses used using useful application applications apply example examples
   work works working kind kinds type types sort basic basics simple simply easy way ways
   grade class school homework kid kids child student
   called call`
    .split(/\s+/)
    .filter(Boolean),
);

const singular = (w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
const tokens = (text) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
const keyOf = (phrase) => tokens(phrase).map(singular).join(" ");

// phrase key -> topic, e.g. "fraction" -> Fractions, "pythagora theorem" -> Pythagorean Theorem
const PHRASES = new Map();
for (const topic of TOPICS) {
  for (const p of [topic.name, ...topic.aliases]) {
    const k = keyOf(p);
    if (k && !PHRASES.has(k)) PHRASES.set(k, topic);
  }
}

/** The meaningful words of a question, singularized. */
function coreWords(input) {
  return tokens(input)
    .filter((w) => !STOP.has(w))
    .map(singular);
}

/** Every run of 1-4 consecutive words, longest first. */
function ngrams(words, maxN = 4) {
  const out = [];
  for (let n = Math.min(maxN, words.length); n >= 1; n--) {
    for (let i = 0; i + n <= words.length; i++) out.push(words.slice(i, i + n).join(" "));
  }
  return out;
}

/** The meaningful part of a question, for display: "can you explain me about fraction" -> "fraction". */
export function coreQuery(input) {
  return coreWords(input).join(" ");
}

/** Exact built-in topic for a question (spelling must match), or null. */
export function findTopic(input) {
  const words = coreWords(input);
  // Also try the raw words in case a topic phrase contains a stop word ("rate of change", "take away").
  const raw = tokens(input).map(singular);
  // Longest phrases first, so "rate of change" beats a shorter partial match.
  const grams = [...ngrams(words), ...ngrams(raw)].sort((a, b) => b.split(" ").length - a.split(" ").length);
  for (const gram of grams) {
    const t = PHRASES.get(gram);
    if (t) return t;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Spelling help: "ration" -> Ratio, "differntion" -> Differentiation, "trionomerty" -> Trigonometry
// ---------------------------------------------------------------------------

function editDistance(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

// Letter-pair overlap (0..1). Robust to several typos in long words.
function dice(a, b) {
  if (a.length < 2 || b.length < 2) return 0;
  const pairs = (s) => {
    const m = new Map();
    for (let i = 0; i < s.length - 1; i++) m.set(s.slice(i, i + 2), (m.get(s.slice(i, i + 2)) || 0) + 1);
    return m;
  };
  const pa = pairs(a);
  const pb = pairs(b);
  let overlap = 0;
  for (const [k, v] of pa) overlap += Math.min(v, pb.get(k) || 0);
  return (2 * overlap) / (a.length - 1 + (b.length - 1));
}

const phonetic = (s) =>
  s.replace(/(shun|sion|shon|tion)/g, "tion").replace(/ph/g, "f").replace(/ck/g, "k").replace(/(.)\1/g, "$1");
const allowedTypos = (len) => (len <= 3 ? 0 : len <= 5 ? 1 : len <= 9 ? 2 : 3);

/** Lower is better; Infinity means "not similar". */
function similarity(q, phrase) {
  const a = q.replace(/ /g, "");
  const b = phrase.replace(/ /g, "");
  if (a.length < 3) return Infinity;
  let best = Infinity;
  const d = editDistance(a, b);
  if (d <= allowedTypos(Math.max(a.length, b.length))) best = d;
  const pd = editDistance(phonetic(a), phonetic(b));
  if (pd <= allowedTypos(b.length)) best = Math.min(best, pd + 0.5);
  if (a.length >= 4 && b.startsWith(a)) best = Math.min(best, 0.75); // "fract", "pythag", "trig"
  if (a.length >= 5) {
    const s = dice(a, b);
    if (s >= 0.6) best = Math.min(best, (1 - s) * 6); // 0.75 overlap -> 1.5
  }
  return best;
}

/** Built-in topics the question probably meant, best first (max 3). */
export function suggestTopics(input) {
  const grams = ngrams(coreWords(input), 3);
  if (grams.length === 0) return [];
  const bestByTopic = new Map();
  for (const g of grams) {
    for (const [phrase, topic] of PHRASES) {
      const s = similarity(g, phrase);
      if (s < (bestByTopic.get(topic) ?? Infinity)) bestByTopic.set(topic, s);
    }
  }
  const ranked = [...bestByTopic.entries()].sort((a, b) => a[1] - b[1]);
  const top = ranked[0]?.[1] ?? 0;
  return ranked
    .filter(([, s]) => s - top < 0.75)
    .slice(0, 3)
    .map(([t]) => t);
}

/** Explanation suited to the student's grade. */
export function explanationFor(topic, grade) {
  return grade <= 5 && topic.explainYoung ? topic.explainYoung : topic.explain;
}

/** Quick-tap topics that fit a grade: closest to the student's level first. */
export function suggestionsFor(grade, count = 8) {
  return TOPICS.filter((t) => t.minGrade <= grade)
    .sort((a, b) => grade - a.minGrade - (grade - b.minGrade))
    .slice(0, count);
}
