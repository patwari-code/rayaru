// More built-in topics, from early grades through calculus. Same shape as TOPICS in topics.js.
// Text is read aloud, so formulas are written in words.

export const MORE_TOPICS = [
  {
    name: "Subtraction",
    emoji: "➖",
    aliases: ["subtract", "subtracting", "minus", "take away", "difference"],
    minGrade: 1,
    explain:
      "Subtraction means taking some away to find how many are left. If you have 7 crayons and give 2 to a friend, 7 minus 2 leaves you with 5.",
    examples: [
      { emoji: "🪙", title: "Getting change", description: "If you pay 10 dollars for a 6 dollar book, the cashier subtracts to give you 4 dollars back." },
      { emoji: "🍪", title: "Sharing snacks", description: "You have 12 cookies and your family eats 5. Subtracting tells you there are 7 left for tomorrow." },
      { emoji: "⏳", title: "Countdown timers", description: "Every second on a timer subtracts one. That's how you know 10 seconds are left until the rocket launches!" },
      { emoji: "🌡️", title: "Temperature change", description: "If it was 30 degrees this morning and 22 tonight, subtracting shows it got 8 degrees cooler." },
      { emoji: "🎂", title: "Figuring out ages", description: "Your grandma was born in 1955. Subtract that from this year to find out how old she is." },
      { emoji: "🏀", title: "Who's winning", description: "If your team has 48 points and the other team has 41, subtract to see you're ahead by 7." },
    ],
  },
  {
    name: "Division",
    emoji: "➗",
    aliases: ["divide", "dividing", "divided by", "sharing equally", "quotient", "long division"],
    minGrade: 3,
    explain:
      "Division means splitting something into equal groups. 12 divided by 3 means sharing 12 things into 3 equal groups, so each group gets 4.",
    examples: [
      { emoji: "🍕", title: "Sharing pizza", description: "8 slices shared by 4 friends means 8 divided by 4, so everyone gets 2 slices. Fair and square!" },
      { emoji: "💵", title: "Splitting a bill", description: "A 60 dollar dinner split between 3 people is 60 divided by 3, which is 20 dollars each." },
      { emoji: "🚌", title: "Field trip buses", description: "If 90 students go on a trip and each bus holds 30, dividing shows you need 3 buses." },
      { emoji: "🏃", title: "Running speed", description: "Running 10 kilometers in 50 minutes means 50 divided by 10, which is 5 minutes per kilometer." },
      { emoji: "🎁", title: "Party bags", description: "With 24 candies and 6 party bags, 24 divided by 6 puts 4 candies in each bag." },
      { emoji: "📅", title: "Weeks in a year", description: "365 days divided by 7 days in a week is about 52 weeks. That's how calendars are planned." },
    ],
  },
  {
    name: "Shapes",
    emoji: "🔺",
    aliases: ["shape", "2d shapes", "3d shapes", "triangle", "triangles", "square", "rectangle", "polygon", "polygons", "geometry"],
    minGrade: 1,
    explain:
      "Geometry is the math of shapes, sizes, and space. Flat shapes like triangles, squares, and circles have sides and corners, while solid shapes like cubes and spheres take up space.",
    examples: [
      { emoji: "🌉", title: "Strong bridges", description: "Bridges use lots of triangles because triangles don't bend out of shape. That makes them super strong." },
      { emoji: "🐝", title: "Honeycombs", description: "Bees build hexagons, shapes with 6 sides. Hexagons fit together with no gaps and use the least wax." },
      { emoji: "⚽", title: "Soccer balls", description: "A classic soccer ball is made of pentagons and hexagons stitched together to make a sphere." },
      { emoji: "🛑", title: "Road signs", description: "Stop signs are octagons with 8 sides, so drivers recognize them even from behind or in fog." },
      { emoji: "📦", title: "Packaging", description: "Boxes are rectangular prisms because they stack neatly without wasting space in trucks." },
      { emoji: "🎡", title: "Wheels and rides", description: "Wheels and Ferris wheels are circles, so every point on the edge is the same distance from the center, giving a smooth ride." },
    ],
  },
  {
    name: "Symmetry",
    emoji: "🦋",
    aliases: ["symmetric", "symmetrical", "line of symmetry", "mirror image", "reflection"],
    minGrade: 3,
    explain:
      "A shape has symmetry when one half is a mirror image of the other half. If you could fold it along a line and both sides match perfectly, that fold is called a line of symmetry.",
    examples: [
      { emoji: "🦋", title: "Butterfly wings", description: "A butterfly's left and right wings match like a mirror. That symmetry helps it fly in a balanced way." },
      { emoji: "✈️", title: "Airplanes", description: "Planes are built symmetrical so both wings create the same lift, keeping the flight steady." },
      { emoji: "🏛️", title: "Buildings", description: "Many famous buildings, like the Taj Mahal, are symmetrical because people find balance beautiful." },
      { emoji: "❄️", title: "Snowflakes", description: "Snowflakes have 6-way symmetry because of the way water molecules join together as they freeze." },
      { emoji: "🎨", title: "Logo design", description: "Designers use symmetry to make logos look balanced and easy to remember." },
      { emoji: "🙂", title: "Faces", description: "Human faces are almost symmetrical. Scientists have found people often see more symmetrical faces as friendly." },
    ],
  },
  {
    name: "Volume",
    emoji: "🧊",
    aliases: ["volumes", "capacity", "cubic units", "cubic centimeters", "liters"],
    minGrade: 5,
    explain:
      "Volume is how much space a 3D object takes up, or how much it can hold. For a box, multiply length times width times height. A box 2 by 3 by 4 centimeters has a volume of 24 cubic centimeters.",
    examples: [
      { emoji: "🐠", title: "Fish tanks", description: "To know how much water a fish tank needs, multiply its length, width, and height to find its volume." },
      { emoji: "📦", title: "Moving boxes", description: "Movers use volume to figure out how many boxes will fit inside a truck." },
      { emoji: "🥤", title: "Drink sizes", description: "Bottles are labeled by volume, like 500 milliliters, so you know how much drink you're getting." },
      { emoji: "🏊", title: "Swimming pools", description: "Pool owners calculate volume to know how much water and how many cleaning chemicals to add." },
      { emoji: "🍦", title: "Ice cream cones", description: "Ice cream companies use the volume of a cone to decide how much ice cream fits in each one." },
      { emoji: "🚚", title: "Concrete trucks", description: "Builders calculate volume to order exactly enough concrete for a driveway or a foundation." },
    ],
  },
  {
    name: "Prime Numbers",
    emoji: "🔢",
    aliases: ["prime", "primes", "prime number", "composite numbers", "factors", "prime factorization"],
    minGrade: 4,
    explain:
      "A prime number is a whole number greater than 1 that can only be divided evenly by 1 and itself. 2, 3, 5, 7, and 11 are prime. 6 is not prime, because 2 times 3 makes 6.",
    examples: [
      { emoji: "🔐", title: "Online security", description: "When you shop or send messages online, your data is protected by codes built on huge prime numbers that are very hard to crack." },
      { emoji: "🦗", title: "Cicada life cycles", description: "Some cicadas come out every 13 or 17 years. These prime cycles help them avoid predators with shorter cycles." },
      { emoji: "⚙️", title: "Gear teeth", description: "Engineers sometimes give gears a prime number of teeth so the same teeth don't always touch, which reduces wear." },
      { emoji: "🎶", title: "Music rhythms", description: "Composers use prime-numbered beats, like groups of 5 or 7, to create unusual and exciting rhythms." },
      { emoji: "🖥️", title: "Computer hashing", description: "Programmers use prime numbers to organize data in computers so information can be found really quickly." },
      { emoji: "🧩", title: "Grouping things", description: "If you have 7 friends, you can't split them into equal teams, because 7 is prime. Knowing primes helps with planning groups." },
    ],
  },
  {
    name: "Coordinates and Graphs",
    emoji: "🗺️",
    aliases: ["coordinate", "coordinates", "graph", "graphs", "graphing", "coordinate plane", "x and y axis", "plotting points", "bar graph", "line graph"],
    minGrade: 5,
    explain:
      "A graph shows information as a picture. On a coordinate grid, every point has two numbers. The x number tells you how far to go across, and the y number tells you how far to go up.",
    examples: [
      { emoji: "🗺️", title: "Maps and GPS", description: "GPS uses coordinates, latitude and longitude, to pinpoint exactly where you are on Earth." },
      { emoji: "🎮", title: "Video games", description: "Every character in a game has x and y coordinates. When you move, the game changes those numbers." },
      { emoji: "📊", title: "Weather charts", description: "Line graphs show temperature over a week, so you can quickly see when it'll be warmest." },
      { emoji: "🚢", title: "Battleship game", description: "In Battleship, you call out coordinates like B5 to find your opponent's ships. That's a coordinate grid!" },
      { emoji: "💹", title: "Stock prices", description: "Investors read graphs of stock prices to see whether a company's value is going up or down." },
      { emoji: "🏥", title: "Growth charts", description: "Doctors plot your height and weight on a graph to check that you're growing healthily." },
    ],
  },
  {
    name: "Circles and Pi",
    emoji: "⭕",
    aliases: ["circle", "circles", "pi", "circumference", "radius", "diameter", "area of a circle"],
    minGrade: 6,
    explain:
      "Pi is a special number, about 3.14, that connects a circle's size to its distance around. The distance around a circle, called the circumference, is pi times the diameter. The area is pi times the radius times the radius.",
    examples: [
      { emoji: "🚲", title: "Bike odometers", description: "Each turn of a wheel moves you forward one circumference. Bike computers use pi to count how far you've ridden." },
      { emoji: "🍕", title: "Pizza value", description: "A 16 inch pizza has about 4 times the area of an 8 inch pizza, not twice as much, because area grows with radius times radius." },
      { emoji: "🛰️", title: "Satellites", description: "Engineers use pi to calculate the circular paths of satellites going around Earth." },
      { emoji: "🎡", title: "Ferris wheels", description: "Designers use pi to work out how far each car travels in one turn of the wheel." },
      { emoji: "🏃", title: "Running tracks", description: "The curved ends of a track are half circles. Pi helps set staggered starting lines so every runner covers the same distance." },
      { emoji: "🥫", title: "Can labels", description: "A label must wrap exactly once around a can, so its length equals the can's circumference, pi times the diameter." },
    ],
  },
  {
    name: "Algebra",
    emoji: "🔤",
    aliases: ["algebraic", "variables", "variable", "expressions", "solve for x", "unknowns"],
    minGrade: 6,
    explain:
      "Algebra uses letters, called variables, to stand for numbers we don't know yet. If x plus 5 equals 12, algebra helps us figure out that x must be 7. It's like solving a number puzzle.",
    examples: [
      { emoji: "🎮", title: "Saving for a game", description: "If a game costs 60 dollars and you have 25, algebra solves 25 plus x equals 60, so you need 35 more." },
      { emoji: "🧁", title: "Scaling recipes", description: "If one batch needs 2 eggs, then n batches need 2 times n eggs. Algebra works for any number of batches." },
      { emoji: "📱", title: "App design", description: "Programmers use variables in code, just like algebra, to keep track of things like your score or level." },
      { emoji: "🚗", title: "Trip planning", description: "Distance equals speed times time. If you drive 60 miles an hour for t hours, you travel 60 t miles." },
      { emoji: "🏋️", title: "Comparing plans", description: "Algebra helps you compare a gym that costs 10 dollars a visit with one that costs 40 a month, to find which is cheaper." },
      { emoji: "🔬", title: "Science formulas", description: "Scientists write rules as algebra, like force equals mass times acceleration, to predict how things move." },
    ],
  },
  {
    name: "Statistics",
    emoji: "📊",
    aliases: ["statistic", "stats", "data", "median", "mode", "range", "data analysis", "survey"],
    minGrade: 6,
    explain:
      "Statistics is the math of collecting, organizing, and understanding data. We use tools like the mean, median, and mode to describe what's typical, and charts to spot patterns.",
    examples: [
      { emoji: "🏀", title: "Sports analytics", description: "Teams study players' shooting statistics to decide who should take the last shot in a close game." },
      { emoji: "🗳️", title: "Election polls", description: "Pollsters ask a few thousand people, then use statistics to predict how millions will vote." },
      { emoji: "💊", title: "Testing medicine", description: "Scientists use statistics to check whether a new medicine really works better than a sugar pill." },
      { emoji: "🎬", title: "Recommendations", description: "Streaming apps use statistics about what you watch to suggest shows you'll probably like." },
      { emoji: "🌍", title: "Climate science", description: "Scientists use statistics on temperatures from many years to understand how our climate is changing." },
      { emoji: "🏪", title: "Store stocking", description: "Stores look at sales data to decide how many umbrellas or sunscreen bottles to order each season." },
    ],
  },
  {
    name: "Square Roots",
    emoji: "√",
    aliases: ["square root", "root", "roots", "radicals", "perfect squares", "squares"],
    minGrade: 7,
    explain:
      "A square root asks: what number times itself gives this number? The square root of 25 is 5, because 5 times 5 is 25. It undoes squaring.",
    examples: [
      { emoji: "🧱", title: "Square tiles", description: "If a square room has an area of 144 square feet, its square root tells you each wall is 12 feet long." },
      { emoji: "📺", title: "Screen sizes", description: "Finding a TV's diagonal uses a square root of the width squared plus the height squared." },
      { emoji: "🚓", title: "Accident investigation", description: "Police estimate a car's speed from its skid marks using a formula with a square root." },
      { emoji: "🌍", title: "Seeing the horizon", description: "How far you can see to the horizon grows with the square root of your height. Climb higher, see farther!" },
      { emoji: "📸", title: "Camera lenses", description: "Camera f-stops like 1.4, 2, 2.8, and 4 go up by about the square root of 2 each step." },
      { emoji: "🎢", title: "Roller coasters", description: "Engineers use square roots to calculate how fast a coaster will be going at the bottom of a drop." },
    ],
  },
  {
    name: "Quadratic Equations",
    emoji: "🎯",
    aliases: ["quadratic", "quadratics", "parabola", "parabolas", "quadratic formula", "x squared"],
    minGrade: 9,
    explain:
      "A quadratic equation has a variable that is squared, like a x squared plus b x plus c equals 0. Its graph is a U-shaped curve called a parabola, and solving it tells you where the curve crosses zero.",
    examples: [
      { emoji: "🏀", title: "Basketball shots", description: "A basketball flies in a parabola. Quadratics can predict whether the ball will reach the hoop." },
      { emoji: "⛲", title: "Fountains", description: "Water from a fountain arcs in a parabola. Designers use quadratics to make sure it lands in the pool." },
      { emoji: "📡", title: "Satellite dishes", description: "Dishes are shaped like parabolas so every signal bounces to one point, the receiver." },
      { emoji: "💰", title: "Best price", description: "Businesses use quadratics to find the ticket price that brings in the most money. Too high or too low earns less." },
      { emoji: "🚀", title: "Rocket launches", description: "Quadratic equations predict how high a model rocket will go and when it will land." },
      { emoji: "🌉", title: "Bridge cables", description: "The main cables of some suspension bridges hang in a parabola shape, which spreads the weight evenly." },
    ],
  },
  {
    name: "Functions",
    emoji: "⚙️",
    aliases: ["function", "f of x", "input output", "domain and range", "linear functions"],
    minGrade: 9,
    explain:
      "A function is a rule that takes an input and gives exactly one output. If the rule is double the number, then an input of 4 gives an output of 8. We write it as f of x equals 2 x.",
    examples: [
      { emoji: "🥤", title: "Vending machines", description: "A vending machine is like a function. Press B3, the input, and you always get the same snack, the output." },
      { emoji: "📱", title: "Phone bills", description: "Your bill is a function of how much data you use. Each amount of data gives exactly one price." },
      { emoji: "🌡️", title: "Temperature conversion", description: "Converting Celsius to Fahrenheit is a function. Every Celsius temperature gives one Fahrenheit temperature." },
      { emoji: "🎮", title: "Game physics", description: "Games use functions to calculate where a jumping character will be at every moment." },
      { emoji: "💵", title: "Hourly wages", description: "Your pay is a function of hours worked. At 15 dollars an hour, pay equals 15 times hours." },
      { emoji: "🧮", title: "Spreadsheets", description: "Spreadsheet formulas are functions. Change an input cell and the output updates automatically." },
    ],
  },
  {
    name: "Trigonometry",
    emoji: "📐",
    aliases: ["trig", "trigonometric", "sine", "cosine", "tangent", "sin cos tan", "soh cah toa", "sohcahtoa", "trigonometry ratios"],
    minGrade: 9,
    explain:
      "Trigonometry studies the relationships between the angles and sides of triangles. Sine, cosine, and tangent are ratios that let you find a missing side or angle when you know some of the others.",
    examples: [
      { emoji: "🏔️", title: "Measuring mountains", description: "Surveyors measure the angle to a mountain top from a known distance, then use tangent to calculate its height without climbing it." },
      { emoji: "🧭", title: "Navigation", description: "Pilots and ship captains use trigonometry to work out their course and how wind or currents push them off track." },
      { emoji: "🎮", title: "Video games", description: "Games use sine and cosine to rotate characters, aim projectiles, and move cameras smoothly." },
      { emoji: "🔊", title: "Sound and music", description: "Sound travels in waves shaped like sine curves. Music apps use trigonometry to create and edit sounds." },
      { emoji: "🏗️", title: "Roof building", description: "Builders use trig to cut rafters at the right angle and length for a roof's slope." },
      { emoji: "🌌", title: "Astronomy", description: "Astronomers use trigonometry to measure the distance to nearby stars by watching how they shift as Earth orbits the Sun." },
    ],
  },
  {
    name: "Logarithms",
    emoji: "🪵",
    aliases: ["logarithm", "log", "logs", "natural log", "ln"],
    minGrade: 10,
    explain:
      "A logarithm answers the question: what power do I need? The log base 10 of 1000 is 3, because 10 to the power of 3 is 1000. Logarithms undo exponents and help us work with numbers that grow very fast.",
    examples: [
      { emoji: "🌋", title: "Earthquakes", description: "The Richter scale is logarithmic. A magnitude 6 earthquake shakes 10 times more than a magnitude 5." },
      { emoji: "🔊", title: "Decibels", description: "Sound loudness is measured in decibels, a log scale. 20 decibels more means the sound is 100 times more intense." },
      { emoji: "🧪", title: "pH of liquids", description: "The pH scale is logarithmic. Lemon juice at pH 2 is 10 times more acidic than something at pH 3." },
      { emoji: "💰", title: "Doubling money", description: "Logarithms tell you how many years it takes savings to double at a given interest rate." },
      { emoji: "🦴", title: "Carbon dating", description: "Scientists use logarithms to work out the age of fossils from how much carbon has decayed." },
      { emoji: "💻", title: "Fast searching", description: "Searching a sorted list of a million items takes only about 20 steps, because the log base 2 of a million is about 20." },
    ],
  },
  {
    name: "Sequences and Series",
    emoji: "🔁",
    aliases: ["sequence", "sequences", "series", "arithmetic sequence", "geometric sequence", "patterns", "number patterns", "fibonacci"],
    minGrade: 8,
    explain:
      "A sequence is a list of numbers that follows a pattern, like 2, 4, 6, 8, which adds 2 each time. A series is what you get when you add up the numbers in a sequence.",
    examples: [
      { emoji: "🌻", title: "Sunflower seeds", description: "Sunflower seeds spiral in Fibonacci numbers, 1, 1, 2, 3, 5, 8, where each number is the sum of the two before." },
      { emoji: "💰", title: "Savings plans", description: "Saving 5 dollars more each week than the week before is an arithmetic sequence. A series adds up your total savings." },
      { emoji: "🦠", title: "Spreading germs", description: "If each sick person infects 2 others, cases grow 1, 2, 4, 8, a geometric sequence. That's why washing hands matters!" },
      { emoji: "🏟️", title: "Stadium seats", description: "If each row has 4 more seats than the row in front, a series tells you the stadium's total seats." },
      { emoji: "🏦", title: "Loan payments", description: "Banks use series to calculate monthly payments on car loans and mortgages." },
      { emoji: "🎹", title: "Piano keys", description: "Each note's frequency is about 1.06 times the one before, a geometric sequence that makes music sound right." },
    ],
  },
  {
    name: "Permutations and Combinations",
    emoji: "🔀",
    aliases: ["permutation", "permutations", "combination", "combinations", "counting principle", "arrangements", "factorial", "factorials", "combinatorics"],
    minGrade: 10,
    explain:
      "Permutations and combinations count the ways to choose or arrange things. In a permutation, order matters, like the order of runners finishing a race. In a combination, order doesn't matter, like picking 3 toppings for a pizza.",
    examples: [
      { emoji: "🔒", title: "Lock codes", description: "A 4-digit lock has 10 times 10 times 10 times 10, which is 10000 possible codes. That's why it's hard to guess." },
      { emoji: "🍕", title: "Pizza toppings", description: "Choosing 3 toppings out of 10 is a combination. There are 120 different pizzas you could make!" },
      { emoji: "🏅", title: "Race medals", description: "With 8 runners, there are 336 ways to award gold, silver, and bronze, because order matters." },
      { emoji: "🎟️", title: "Lotteries", description: "Combinations show why winning the lottery is so unlikely. There can be millions of possible number picks." },
      { emoji: "🔐", title: "Strong passwords", description: "Each extra character multiplies the number of possible passwords, making them much harder for hackers to guess." },
      { emoji: "👕", title: "Outfits", description: "With 4 shirts, 3 pants, and 2 pairs of shoes, you can make 4 times 3 times 2, which is 24 outfits." },
    ],
  },
  {
    name: "Vectors",
    emoji: "➡️",
    aliases: ["vector", "magnitude and direction", "vector addition"],
    minGrade: 11,
    explain:
      "A vector is a quantity that has both a size, called its magnitude, and a direction. Speed tells you how fast, but velocity, a vector, tells you how fast and which way.",
    examples: [
      { emoji: "✈️", title: "Flying in wind", description: "Pilots add the plane's velocity vector to the wind's vector to know their real path over the ground." },
      { emoji: "🎮", title: "Game movement", description: "Every move in a video game is a vector telling a character how far to move and in which direction." },
      { emoji: "⚽", title: "Kicking a ball", description: "A kick's force is a vector. Its direction and strength decide where the ball goes." },
      { emoji: "🧭", title: "Navigation apps", description: "Maps apps combine vectors of distance and direction to give you turn-by-turn routes." },
      { emoji: "🏗️", title: "Building safety", description: "Engineers use force vectors to make sure bridges and buildings can handle wind, weight, and earthquakes." },
      { emoji: "🌊", title: "Swimming across rivers", description: "To swim straight across a river, you aim upstream so your vector and the current's vector add up to straight across." },
    ],
  },
  {
    name: "Matrices",
    emoji: "🔲",
    aliases: ["matrix", "matrix multiplication", "determinant", "linear algebra"],
    minGrade: 11,
    explain:
      "A matrix is a rectangular grid of numbers arranged in rows and columns. Matrices let us organize lots of data and transform it all at once, like rotating every point in a picture.",
    examples: [
      { emoji: "🖼️", title: "Photo filters", description: "A digital photo is a matrix of pixel values. Filters and edits are matrix operations on those numbers." },
      { emoji: "🎮", title: "3D graphics", description: "Games use matrices to rotate, scale, and move 3D objects so they look right from the camera's view." },
      { emoji: "🤖", title: "Artificial intelligence", description: "AI systems do billions of matrix multiplications to recognize faces, translate languages, and more." },
      { emoji: "🔍", title: "Search engines", description: "Search engines have used giant matrices of links between web pages to rank which pages are most important." },
      { emoji: "📈", title: "Business data", description: "Companies store sales by product and month in matrices to quickly calculate totals and trends." },
      { emoji: "🔐", title: "Secret codes", description: "Some codes scramble messages by multiplying them by a matrix. Only someone with the inverse matrix can unscramble them." },
    ],
  },
  {
    name: "Calculus",
    emoji: "∫",
    aliases: ["calc", "calculas", "calculous", "ap calculus", "precalculus"],
    minGrade: 11,
    explain:
      "Calculus is the math of change. It has two big ideas. Differentiation finds how fast something is changing at any instant, and integration adds up tiny pieces to find a total, like a distance or an area.",
    examples: [
      { emoji: "🚀", title: "Launching rockets", description: "NASA uses calculus to work out a rocket's changing speed and fuel use, and the exact path to reach orbit." },
      { emoji: "🚗", title: "Self-driving cars", description: "Self-driving cars use calculus to predict how other cars are speeding up or slowing down, so they can react safely." },
      { emoji: "💊", title: "Medicine dosing", description: "Doctors use calculus to model how quickly a medicine builds up and leaves the body, to choose safe doses." },
      { emoji: "🎢", title: "Roller coasters", description: "Designers use calculus to shape curves so riders feel thrilling but safe changes in speed and force." },
      { emoji: "📈", title: "Business growth", description: "Companies use calculus to find the production level that gives the most profit." },
      { emoji: "🌡️", title: "Weather forecasting", description: "Forecast models are built from calculus equations describing how air pressure, temperature, and wind change." },
    ],
  },
  {
    name: "Differentiation",
    emoji: "📉",
    aliases: ["derivative", "derivatives", "differentiate", "differential calculus", "rate of change", "slope of a curve", "instantaneous rate"],
    minGrade: 11,
    explain:
      "Differentiation finds the derivative, which is the exact rate of change at a single moment. If a curve shows your position over time, its derivative at any point is your speed at that instant, like the slope of the curve right there.",
    examples: [
      { emoji: "🚓", title: "Speedometers", description: "A speedometer shows the derivative of your position. It tells your speed right now, not your average speed." },
      { emoji: "📦", title: "Cheapest packaging", description: "Companies set the derivative to zero to find box dimensions that hold the most while using the least cardboard." },
      { emoji: "📈", title: "Stock trends", description: "Analysts use derivatives to see how fast a price is rising or falling, and whether that change is speeding up." },
      { emoji: "⚾", title: "Peak of a throw", description: "A ball is at its highest point when the derivative of its height is zero, the moment it stops rising." },
      { emoji: "🦠", title: "Disease spread", description: "Health experts watch the derivative of case counts. If it's shrinking, the spread is slowing down." },
      { emoji: "🤖", title: "Training AI", description: "AI models learn by using derivatives to figure out which small changes will reduce their mistakes the fastest." },
    ],
  },
  {
    name: "Integration",
    emoji: "∑",
    aliases: ["integral", "integrals", "integrate", "integral calculus", "area under a curve", "antiderivative", "antiderivatives"],
    minGrade: 12,
    explain:
      "Integration adds up infinitely many tiny pieces to find a whole. If you know your speed at every moment, integrating it gives the total distance traveled. On a graph, it's the area under the curve.",
    examples: [
      { emoji: "🚗", title: "Distance traveled", description: "Your car's trip computer integrates your speed over time to show how far you've driven." },
      { emoji: "⚡", title: "Electricity bills", description: "Power companies integrate the power you use over a month to calculate your total energy and your bill." },
      { emoji: "🏟️", title: "Curved structures", description: "Architects integrate to find the area and volume of curved roofs and domes to order the right materials." },
      { emoji: "💧", title: "Water in a reservoir", description: "Engineers integrate the flow rate of a river to find how much water fills a reservoir over time." },
      { emoji: "🏥", title: "Medical scans", description: "CT scanners use integration to combine thousands of X-ray measurements into a detailed picture of the inside of your body." },
      { emoji: "🚀", title: "Rocket fuel", description: "Space engineers integrate the rate a rocket burns fuel to know exactly how much it needs for the whole mission." },
    ],
  },
  {
    name: "Limits",
    emoji: "🔭",
    aliases: ["limit", "approaching", "infinity", "continuity"],
    minGrade: 12,
    explain:
      "A limit describes what value something gets closer and closer to as its input approaches a certain number, even if it never quite gets there. Limits are the foundation that calculus is built on.",
    examples: [
      { emoji: "🏃", title: "Zeno's race", description: "Halfway, then half of what's left, again and again: the total distance approaches a limit, so you do reach the finish line." },
      { emoji: "📸", title: "Slow-motion video", description: "Taking frames closer and closer together approaches the limit of seeing one exact instant. That's the idea behind instantaneous speed." },
      { emoji: "🍕", title: "Infinite slices", description: "Cutting a circle into more and more thin slices and rearranging them approaches a rectangle. That's how the area formula pi r squared was found." },
      { emoji: "💰", title: "Compound interest", description: "Compounding interest more and more often approaches a limit involving the special number e, used in banking." },
      { emoji: "🖥️", title: "Computer graphics", description: "Curves on screens are drawn with tiny straight lines. As the lines shrink, they approach the limit of a perfectly smooth curve." },
      { emoji: "🌡️", title: "Cooling coffee", description: "A hot drink cools toward room temperature. Room temperature is the limit it approaches but never goes below." },
    ],
  },
];
