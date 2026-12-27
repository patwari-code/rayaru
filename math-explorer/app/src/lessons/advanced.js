// Step-by-step lessons for high-school topics. Each still starts from zero.

export const ADVANCED_LESSONS = {
  "Sequences and Series": {
    hook: "Can you guess the next number: 2, 4, 6, 8? If you said 10, you just spotted a sequence!",
    steps: [
      { title: "The big idea", text: "A sequence is a list of numbers that follows a pattern. Like stairs, each step follows a rule. 2, 4, 6, 8 adds 2 each time. 1, 2, 4, 8 doubles each time. Finding the rule lets you predict what comes next." },
      { title: "Let's try one", text: "Look at 5, 8, 11, 14. What's happening? Each number is 3 more than the one before. So the next number is 17, then 20. A sequence that adds the same amount each time is called arithmetic. One that multiplies by the same amount each time, like 3, 6, 12, 24, is called geometric." },
      { title: "Going deeper", text: "A series is what you get when you add up a sequence. Here's a famous trick. A young mathematician named Gauss was asked to add all the numbers from 1 to 100. He noticed that 1 plus 100 is 101, 2 plus 99 is 101, and so on, making 50 pairs. So the total is 50 times 101, which is 5050. He did it in seconds!" },
      { title: "Level up", text: "Some series go on forever but still add up to a fixed number. One half plus one fourth plus one eighth, and so on forever, adds up to exactly 1. Picture eating half a cake, then half of what's left, again and again. You'll never go past one whole cake! The Fibonacci sequence, 1, 1, 2, 3, 5, 8, where each number is the sum of the two before, appears in sunflowers, pinecones, and seashells." },
    ],
    quizzes: [
      { after: 1, q: "What comes next: 3, 7, 11, 15?", choices: ["18", "19", "20"], answer: 1, why: "The rule is add 4, so 15 plus 4 is 19." },
      { after: 2, q: "Is 2, 6, 18, 54 arithmetic or geometric?", choices: ["Arithmetic", "Geometric", "Neither"], answer: 1, why: "Each number is multiplied by 3, so it's geometric." },
    ],
  },

  "Quadratic Equations": {
    hook: "When you throw a basketball, it flies in a beautiful curve. That curve is described by a quadratic equation!",
    steps: [
      { title: "The big idea", text: "A quadratic is a rule where a number gets squared, multiplied by itself. Imagine squares of different sizes. A square with side 1 has area 1, side 2 has area 4, side 3 has area 9. The area grows faster and faster. That squaring is what makes something quadratic." },
      { title: "Let's try one", text: "Let's graph y equals x squared. When x is 0, y is 0. When x is 1, y is 1. When x is 2, y is 4. And with negatives, minus 2 squared is also 4! Plot those points and you get a U shape, called a parabola. It's the same shape as a ball's path through the air, just upside down." },
      { title: "Going deeper", text: "A quadratic equation looks like a x squared plus b x plus c equals 0. Solving it means finding where the parabola crosses the x axis, and there can be 2 answers, 1 answer, or none. Sometimes you can factor it. For x squared minus 5 x plus 6 equals 0, think of two numbers that multiply to 6 and add to 5, which are 2 and 3. So x is 2 or 3." },
      { title: "Level up", text: "When factoring is hard, the quadratic formula always works: x equals negative b, plus or minus the square root of b squared minus 4 a c, all over 2 a. The part under the square root, called the discriminant, tells you how many answers there are before you even solve! Engineers use quadratics to design bridges, satellite dishes, and to find the best price that earns the most money." },
    ],
    quizzes: [
      { after: 1, q: "What shape is the graph of y equals x squared?", choices: ["A straight line", "A U-shaped parabola", "A circle"], answer: 1, why: "Squaring makes the graph curve up on both sides, a parabola." },
      { after: 2, q: "What are the solutions of x squared minus 7 x plus 12 equals 0?", choices: ["3 and 4", "2 and 6", "1 and 12"], answer: 0, why: "3 and 4 multiply to 12 and add to 7." },
    ],
  },

  Functions: {
    hook: "Imagine a magic machine: you put a number in, and a new number pops out. That machine is a function!",
    steps: [
      { title: "The big idea", text: "A function is like a machine with a rule. You drop in an input, the machine follows its rule, and out comes an output. If the rule is add 3, putting in 5 gives you 8. Putting in 10 gives you 13. The same input always gives the same output." },
      { title: "Let's try one", text: "We write functions like f of x equals 2 x plus 1. The x is the input. Let's find f of 4: 2 times 4 is 8, plus 1 is 9. So f of 4 equals 9. Think of a vending machine: press B3, and you always get the same snack. That reliability is what makes it a function." },
      { title: "Going deeper", text: "The set of all inputs you're allowed to use is called the domain, and all the outputs you can get is called the range. For example, you can't take the square root of a negative number in regular math, so negative numbers aren't in that function's domain. When you graph a function, each input matches exactly one point above or below it." },
      { title: "Level up", text: "Functions can be combined. Feeding the output of one into another is called composition, like an assembly line. And some functions can be undone by an inverse function. If f doubles a number, its inverse halves it. Every app and game is built from functions, from converting temperatures to calculating your score. They're the core idea behind all of calculus too." },
    ],
    quizzes: [
      { after: 1, q: "If f of x equals x plus 6, what is f of 4?", choices: ["10", "24", "2"], answer: 0, why: "Put 4 in for x: 4 plus 6 is 10." },
      { after: 2, q: "If f doubles a number, what does its inverse do?", choices: ["Squares it", "Halves it", "Adds 2"], answer: 1, why: "Halving undoes doubling, so it's the inverse." },
    ],
  },

  Trigonometry: {
    hook: "How can you measure the height of a mountain without climbing it? Trigonometry lets you!",
    steps: [
      { title: "The big idea", text: "Trigonometry is the math of triangles, and how their angles connect to their sides. Imagine a ladder leaning against a wall. The steeper the angle, the higher up the wall it reaches. Trigonometry tells you exactly how high, just from the angle and the ladder's length." },
      { title: "Let's try one", text: "In a right triangle, pick one of the pointy angles. The side across from it is the opposite side. The side next to it is the adjacent side. The longest side is the hypotenuse. There's a famous memory trick: SOH CAH TOA. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent." },
      { title: "Going deeper", text: "These ratios are always the same for the same angle, no matter how big the triangle is. So if you stand 50 meters from a tree and look up at its top at a 45 degree angle, the tangent of 45 degrees is 1. That means the opposite side equals the adjacent side, so the tree is about 50 meters tall, plus your eye height!" },
      { title: "Level up", text: "Trigonometry goes beyond triangles. If you trace the height of a point on a spinning wheel over time, you get a smooth wave called a sine wave. Sound, light, ocean tides, and electricity all move in sine waves. So trigonometry powers music apps, GPS, video game graphics, and the electricity in your walls!" },
    ],
    quizzes: [
      { after: 1, q: "In SOH CAH TOA, what does sine equal?", choices: ["Opposite over hypotenuse", "Adjacent over hypotenuse", "Opposite over adjacent"], answer: 0, why: "SOH means sine is opposite over hypotenuse." },
      { after: 2, q: "Why can we measure a tall tree using trigonometry?", choices: ["Trees are triangles", "The ratios stay the same for the same angle", "Trees are always 50 meters"], answer: 1, why: "The angle's ratio is fixed, so knowing the distance and angle gives the height." },
    ],
  },

  Logarithms: {
    hook: "How many times would you have to fold a paper in half to reach the moon? Logarithms answer questions like that!",
    steps: [
      { title: "The big idea", text: "A logarithm answers the question: how many times do I multiply a number by itself to get another number? Imagine starting with 1 and doubling: 2, 4, 8. It took 3 doublings to reach 8. So the log base 2 of 8 is 3. Logarithms count multiplications." },
      { title: "Let's try one", text: "Let's find the log base 10 of 1000. How many 10s do you multiply to get 1000? 10 times 10 is 100, times 10 is 1000. That's three 10s, so the answer is 3. Here's a shortcut: for powers of 10, just count the zeros!" },
      { title: "Going deeper", text: "Logarithms undo exponents. If 2 to the power of 5 is 32, then the log base 2 of 32 is 5. They also turn multiplication into addition: the log of a times b equals the log of a plus the log of b. Before calculators existed, scientists used this trick with log tables to multiply huge numbers quickly." },
      { title: "Level up", text: "Logarithmic scales help us handle numbers that range from tiny to gigantic. The Richter scale for earthquakes, decibels for sound, and the pH scale for acids are all logarithmic, so each step up means 10 times more. And the special number e, about 2.718, gives the natural logarithm, which describes growth and decay, from money in a bank to the age of fossils." },
    ],
    quizzes: [
      { after: 1, q: "What is the log base 10 of 100?", choices: ["2", "10", "100"], answer: 0, why: "10 times 10 is 100, so it takes two 10s." },
      { after: 2, q: "If 3 to the power of 4 is 81, what is the log base 3 of 81?", choices: ["3", "4", "27"], answer: 1, why: "Logarithms undo exponents, so the answer is the exponent, 4." },
    ],
  },

  "Permutations and Combinations": {
    hook: "How many different outfits can you make from just a few shirts and pants? The answer might surprise you!",
    steps: [
      { title: "The big idea", text: "This is the math of counting choices. Imagine you have 3 shirts and 2 pairs of pants. For each shirt, you can pick either pants. That's 3 times 2, which is 6 outfits. When you make choices one after another, multiply the number of options at each step." },
      { title: "Let's try one", text: "How many ways can 3 friends line up for a photo? For the first spot, any of the 3. For the second, 2 are left. For the last spot, just 1. So 3 times 2 times 1 equals 6 ways. Multiplying down like that is called a factorial, and we write it as 3 with an exclamation point." },
      { title: "Going deeper", text: "When order matters, like gold, silver, and bronze medals, it's called a permutation. When order doesn't matter, like picking 3 pizza toppings, it's a combination. Choosing pepperoni, mushroom, and olive is the same pizza in any order. So there are always fewer combinations than permutations, because we don't count rearrangements." },
      { title: "Level up", text: "Factorials grow incredibly fast. 10 factorial is over 3 million, and a shuffled deck of 52 cards has more possible orders than there are atoms on Earth! That's why every good shuffle is probably an order that has never existed before. This counting math keeps passwords safe, helps scientists study DNA, and explains why lotteries are so hard to win." },
    ],
    quizzes: [
      { after: 0, q: "With 4 shirts and 3 pants, how many outfits can you make?", choices: ["7", "12", "34"], answer: 1, why: "Multiply the choices: 4 times 3 is 12." },
      { after: 2, q: "Choosing 2 ice cream flavors for a bowl is a...", choices: ["Permutation", "Combination", "Factorial"], answer: 1, why: "Chocolate and vanilla is the same bowl in any order, so order doesn't matter." },
    ],
  },

  Vectors: {
    hook: "If I tell you to walk 5 steps, you'd ask: which way? That's exactly why we need vectors!",
    steps: [
      { title: "The big idea", text: "A vector is something that has both a size and a direction. Saying a car moves at 60 kilometers per hour tells you how fast. Saying it moves 60 kilometers per hour going north tells you how fast and which way. That second one is a vector, and we draw it as an arrow." },
      { title: "Let's try one", text: "Imagine walking 3 blocks east, then 4 blocks north. Draw those as two arrows, tip to tail. The arrow from where you started to where you ended is the total, called the resultant vector. Using the Pythagorean theorem, it's 5 blocks long, pointing northeast!" },
      { title: "Going deeper", text: "We can write vectors as numbers, like 3, 4, meaning 3 across and 4 up. To add vectors, just add the matching parts: 3, 4 plus 1, 2 equals 4, 6. The length of a vector is called its magnitude. Forces, velocities, and wind are all vectors, so engineers add them to see their combined effect." },
      { title: "Level up", text: "Vectors also work in 3 dimensions and beyond. There are two ways to multiply vectors. The dot product tells you how much two arrows point the same way. The cross product gives a new arrow pointing straight out from both. Video games and 3D movies use vectors for every movement, light ray, and camera angle, and AI systems represent words as vectors with hundreds of directions!" },
    ],
    quizzes: [
      { after: 0, q: "Which of these is a vector?", choices: ["10 kilograms", "20 kilometers per hour going west", "5 minutes"], answer: 1, why: "It has a size, 20 kilometers per hour, and a direction, west." },
      { after: 2, q: "What is 2, 3 plus 4, 1?", choices: ["6, 4", "8, 3", "6, 3"], answer: 0, why: "Add the matching parts: 2 plus 4 is 6, and 3 plus 1 is 4." },
    ],
  },

  Matrices: {
    hook: "Every photo on your phone is secretly a giant grid of numbers. That grid is called a matrix!",
    steps: [
      { title: "The big idea", text: "A matrix is a rectangle of numbers arranged in rows and columns, like a spreadsheet or a seating chart. Imagine tracking how many apples and oranges three stores sold. Put stores in rows and fruits in columns, and you've made a matrix!" },
      { title: "Let's try one", text: "We describe a matrix by its size: rows by columns. A matrix with 2 rows and 3 columns is a 2 by 3 matrix. To add two matrices of the same size, add the numbers in matching spots. If one store sold 5 apples on Monday and 3 on Tuesday, the total matrix shows 8." },
      { title: "Going deeper", text: "Multiplying matrices is more interesting. You multiply each row of the first matrix by each column of the second, pairing up numbers and adding the results. It's like calculating a shopping bill: quantities times prices, all added up. The order matters too, so A times B is usually different from B times A." },
      { title: "Level up", text: "Matrices can transform things. Multiplying every point of a picture by the right matrix can rotate it, stretch it, or flip it, which is exactly how video games move 3D characters. Matrices also solve many equations at once, help search engines rank web pages, and AI systems like voice assistants do billions of matrix multiplications every second." },
    ],
    quizzes: [
      { after: 1, q: "A matrix with 3 rows and 2 columns is called...", choices: ["2 by 3", "3 by 2", "6 by 1"], answer: 1, why: "We say rows first, then columns, so it's 3 by 2." },
      { after: 2, q: "In matrix multiplication, does order matter?", choices: ["Yes, usually", "No, never", "Only for big matrices"], answer: 0, why: "A times B is usually different from B times A." },
    ],
  },

  Limits: {
    hook: "Can you keep walking halfway to a wall forever and never touch it? This puzzle leads to limits!",
    steps: [
      { title: "The big idea", text: "A limit describes what a value gets closer and closer to, even if it never quite gets there. Imagine walking toward a door, and each step goes half the remaining distance. You get closer and closer and closer. The door is the limit of where you're heading." },
      { title: "Let's try one", text: "Look at the numbers 0.9, 0.99, 0.999, 0.9999. Each one gets closer to 1. If you keep adding 9s forever, the limit is exactly 1. In fact, mathematicians agree that 0.9 repeating forever is equal to 1. Mind blown!" },
      { title: "Going deeper", text: "Limits let us talk about things that are tricky to calculate directly. Take 1 divided by x. As x gets bigger and bigger, 1 divided by x gets closer to 0. We say the limit as x goes to infinity is 0. Limits also handle places where a formula breaks, like dividing by zero, by asking what happens as you get really, really close." },
      { title: "Level up", text: "Limits are the foundation of calculus. Speed at one exact instant is really a limit: measure distance over smaller and smaller time intervals, and see what number it approaches. Area under a curve is a limit too, adding up thinner and thinner rectangles. Mathematicians took nearly 200 years after calculus was invented to define limits precisely!" },
    ],
    quizzes: [
      { after: 1, q: "What do 0.9, 0.99, 0.999 get closer to?", choices: ["0", "1", "10"], answer: 1, why: "Each extra 9 gets closer to 1, so the limit is 1." },
      { after: 2, q: "As x gets really big, what does 1 divided by x approach?", choices: ["0", "1", "Infinity"], answer: 0, why: "Dividing 1 by a huge number gives a tiny number, close to 0." },
    ],
  },

  Calculus: {
    hook: "How does NASA land a rover on Mars, or a car know how fast it's going? Both use calculus, the math of change!",
    steps: [
      { title: "The big idea", text: "Calculus is the math of things that change. Imagine riding a bike. Sometimes you speed up, sometimes you slow down. Regular math is great when things stay steady, but calculus can describe exactly what's happening at every single moment, even when everything keeps changing." },
      { title: "Let's try one", text: "Calculus has two big ideas. The first is differentiation: finding how fast something is changing right now, like reading a speedometer. The second is integration: adding up lots of tiny pieces to find a total, like figuring out how far you've traveled from your speed at each moment. These two ideas are opposites, like zipping and unzipping." },
      { title: "Going deeper", text: "Both ideas use limits. To find speed at one instant, measure the distance traveled over tinier and tinier bits of time, and see what number it settles on. To find the area of a curvy shape, fill it with thinner and thinner rectangles and add them up. Zooming in until curves look straight is the heart of calculus." },
      { title: "Level up", text: "The fundamental theorem of calculus says differentiation and integration undo each other, which connects them into one powerful toolkit. Isaac Newton and Gottfried Leibniz invented calculus in the 1600s to explain planets and motion. Today it's used to design roller coasters, predict weather, model diseases, train artificial intelligence, and send rockets into space." },
    ],
    quizzes: [
      { after: 1, q: "Which part of calculus finds how fast something is changing right now?", choices: ["Integration", "Differentiation", "Multiplication"], answer: 1, why: "Differentiation finds the rate of change at an instant, like a speedometer." },
      { after: 2, q: "What do differentiation and integration have in common?", choices: ["Both use limits", "Both only work on circles", "Both are about adding"], answer: 0, why: "Both zoom in using limits, with tinier time steps or thinner rectangles." },
    ],
  },

  Differentiation: {
    hook: "Your car's speedometer shows your speed at this exact second. How does it know? Differentiation!",
    steps: [
      { title: "The big idea", text: "Differentiation finds how fast something is changing at one exact moment. Imagine hiking up a hill. Some parts are steep and some are flat. Differentiation tells you exactly how steep the path is right where you're standing." },
      { title: "Let's try one", text: "Say you drive 100 kilometers in 2 hours. Your average speed is 50 kilometers per hour. But you probably sped up and slowed down along the way! To find your speed at one instant, measure over a shorter time, then shorter, then shorter still. The number it settles on is your instant speed. That's called the derivative." },
      { title: "Going deeper", text: "On a graph, the derivative is the slope of the curve at a single point, the steepness of a line that just touches the curve there. There are shortcut rules. For y equals x squared, the derivative is 2 x. So at x equals 3, the curve is rising with a slope of 6. For x cubed, the derivative is 3 x squared. Bring the power down in front, then lower the power by one." },
      { title: "Level up", text: "When the derivative is zero, the curve is flat for an instant, which happens at the very top or bottom of a hill. That's how businesses find maximum profit, and engineers find the strongest, lightest designs. The derivative of speed is acceleration, the feeling of being pushed into your seat. And artificial intelligence learns by using derivatives to figure out how to reduce its mistakes, step by step." },
    ],
    quizzes: [
      { after: 1, q: "What does a derivative tell you?", choices: ["The total distance", "The rate of change at one instant", "The average of numbers"], answer: 1, why: "A derivative measures how fast something is changing at one exact moment." },
      { after: 2, q: "Using the power rule, what's the derivative of x squared?", choices: ["2 x", "x", "x cubed"], answer: 0, why: "Bring the 2 down in front and lower the power by one, which gives 2 x." },
    ],
  },

  Integration: {
    hook: "If you know how fast you were running every second, can you work out how far you ran? Integration does that!",
    steps: [
      { title: "The big idea", text: "Integration means adding up lots of tiny pieces to find a whole. Imagine filling a bathtub. Water flows in a little bit every second. Add up all those little bits, and you know how much water is in the tub. That's integration." },
      { title: "Let's try one", text: "Say you walk at 3 kilometers per hour for 2 hours. Draw a graph of your speed: a flat line at 3, going across 2 hours. The area under that line is a rectangle, 3 times 2, which is 6. And you walked exactly 6 kilometers! The area under a speed graph is the distance traveled." },
      { title: "Going deeper", text: "When the graph curves, we fill the area with thin rectangles and add them up. Thinner rectangles fit better, and with infinitely thin ones, the answer becomes exact. Integration also undoes differentiation. If the derivative of x squared is 2 x, then the integral of 2 x is x squared, plus a constant, because any starting value would work." },
      { title: "Level up", text: "Integration finds areas, volumes, and totals of anything that changes over time. Engineers use it to calculate how much fuel a rocket burns, how much electricity a city uses, and how much weight a dam can hold. CT scanners in hospitals use integration to turn thousands of X ray measurements into a 3D picture of the inside of your body!" },
    ],
    quizzes: [
      { after: 1, q: "You bike at 10 kilometers per hour for 3 hours. What's the area under the speed graph?", choices: ["13", "30", "3"], answer: 1, why: "The area is a rectangle, 10 times 3, which equals 30 kilometers." },
      { after: 2, q: "Integration is the opposite of...", choices: ["Addition", "Differentiation", "Division"], answer: 1, why: "Integration and differentiation undo each other." },
    ],
  },
};
