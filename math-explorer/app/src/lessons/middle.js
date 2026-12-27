// Step-by-step lessons for middle-grade topics. Same shape as early.js.

export const MIDDLE_LESSONS = {
  Percentage: {
    hook: "When your phone says 50 percent battery, do you know exactly what that means? Let's find out!",
    steps: [
      { title: "The big idea", text: "Percent means out of 100. Imagine a grid with 100 little squares. If you color 30 of them, you've colored 30 percent. So 100 percent means all of it, 50 percent means half, and 0 percent means none." },
      { title: "Let's try one", text: "Let's find 10 percent of 50 dollars. 10 percent means 10 out of every 100, which is one tenth. One tenth of 50 is 5. So 10 percent of 50 dollars is 5 dollars! Here's the shortcut: to find 10 percent, just move the decimal point one place to the left." },
      { title: "Going deeper", text: "Percents, fractions, and decimals are three ways of saying the same thing. 50 percent is one half, which is 0.5. 25 percent is one fourth, which is 0.25. To find any percent of a number, turn the percent into a decimal and multiply. So 20 percent of 80 is 0.2 times 80, which is 16." },
      { title: "Level up", text: "Percents can also describe change. If a game's price goes from 40 dollars down to 30, it dropped by 10 dollars. 10 out of 40 is one fourth, so that's a 25 percent discount. Be careful though! If something goes up 50 percent and then down 50 percent, you don't end up where you started. 100 goes up to 150, then down to 75!" },
    ],
    quizzes: [
      { after: 0, q: "If you colored half of a 100-square grid, what percent is that?", choices: ["25 percent", "50 percent", "100 percent"], answer: 1, why: "Half of 100 is 50, so it's 50 percent." },
      { after: 2, q: "What is 25 percent of 40?", choices: ["10", "25", "4"], answer: 0, why: "25 percent is one fourth, and one fourth of 40 is 10." },
    ],
  },

  Ratio: {
    hook: "Have you ever made lemonade and it tasted way too sour? Getting it just right is all about ratios!",
    steps: [
      { title: "The big idea", text: "A ratio compares two amounts. Imagine a bowl of fruit with 2 apples and 3 bananas. The ratio of apples to bananas is 2 to 3. It tells you that for every 2 apples, there are 3 bananas." },
      { title: "Let's try one", text: "Say a lemonade recipe uses 1 cup of lemon juice for every 4 cups of water. That's a ratio of 1 to 4. If you want to make a bigger batch with 2 cups of lemon juice, you double the water too, so 8 cups. The ratio 2 to 8 tastes exactly the same as 1 to 4!" },
      { title: "Going deeper", text: "Ratios like 1 to 4 and 2 to 8 are called equivalent ratios, just like equivalent fractions. You can simplify a ratio by dividing both sides by the same number. A class with 12 girls and 8 boys has a ratio of 12 to 8, and dividing both by 4 gives 3 to 2. When two ratios are equal, we call it a proportion." },
      { title: "Level up", text: "Proportions help you solve real problems. If 3 notebooks cost 6 dollars, how much do 7 cost? Each notebook costs 6 divided by 3, which is 2 dollars, so 7 notebooks cost 14 dollars. That's called a unit rate. Ratios also power maps, model trains, and recipes, and the famous golden ratio, about 1.618, appears in art, sunflowers, and seashells." },
    ],
    quizzes: [
      { after: 0, q: "A basket has 4 red balls and 1 blue ball. What's the ratio of red to blue?", choices: ["1 to 4", "4 to 1", "4 to 5"], answer: 1, why: "Red comes first, so 4 red to 1 blue is 4 to 1." },
      { after: 2, q: "Which ratio is equivalent to 2 to 3?", choices: ["4 to 6", "3 to 2", "2 to 6"], answer: 0, why: "Doubling both sides of 2 to 3 gives 4 to 6." },
    ],
  },

  Average: {
    hook: "If you scored 7, 9, and 8 on three spelling tests, what's your typical score? That's the average!",
    steps: [
      { title: "The big idea", text: "An average is one number that represents a whole group. Imagine three friends with 2, 4, and 6 candies. If they put all their candies together and shared them equally, everyone would get 4. So the average is 4!" },
      { title: "Let's try one", text: "To find the average, also called the mean, add up all the numbers, then divide by how many numbers there are. For test scores of 7, 9, and 8: 7 plus 9 plus 8 is 24. There are 3 scores, so 24 divided by 3 is 8. Your average score is 8." },
      { title: "Going deeper", text: "There are other kinds of averages. The median is the middle number when you line them up in order. The mode is the number that shows up most often. For 2, 3, 3, 5, and 12, the mean is 5, the median is 3, and the mode is 3. Each one tells a slightly different story!" },
      { title: "Level up", text: "One really big or small number, called an outlier, can pull the mean a lot. If 9 people earn 50 thousand dollars and one earns 10 million, the mean is over a million, which doesn't describe anyone! The median stays at 50 thousand. That's why news reports often use the median for things like house prices and salaries." },
    ],
    quizzes: [
      { after: 1, q: "What is the average of 4, 6, and 8?", choices: ["6", "18", "5"], answer: 0, why: "4 plus 6 plus 8 is 18, and 18 divided by 3 is 6." },
      { after: 2, q: "What is the median of 1, 3, and 9?", choices: ["3", "4", "9"], answer: 0, why: "Lined up in order, 3 is right in the middle." },
    ],
  },

  Probability: {
    hook: "When you flip a coin, can you guess if it'll land heads or tails? Probability helps us predict chance!",
    steps: [
      { title: "The big idea", text: "Probability is how likely something is to happen. Some things are impossible, like a cat flying to the moon. Some things are certain, like the sun rising tomorrow. Most things are somewhere in between, like whether it'll rain today." },
      { title: "Let's try one", text: "When you flip a coin, there are 2 possible outcomes, heads or tails, and each is equally likely. So the chance of heads is 1 out of 2, or one half. Roll a dice, and there are 6 sides, so the chance of rolling a 4 is 1 out of 6." },
      { title: "Going deeper", text: "Probability is a number from 0 to 1. Zero means impossible, 1 means certain, and one half means a fifty fifty chance. To find it, divide the number of ways you can win by the total number of outcomes. A bag with 3 red marbles and 1 blue marble gives a 3 out of 4 chance of picking red." },
      { title: "Level up", text: "For two events in a row, multiply their probabilities. The chance of flipping heads twice is one half times one half, which is one fourth. And here's a myth buster: if a coin lands heads 5 times in a row, the next flip is still exactly fifty fifty. Coins don't remember! Scientists, insurance companies, and weather forecasters all use probability to make smart predictions." },
    ],
    quizzes: [
      { after: 1, q: "What's the chance of rolling a 6 on a normal dice?", choices: ["1 out of 6", "1 out of 2", "6 out of 6"], answer: 0, why: "There's 1 six and 6 sides, so it's 1 out of 6." },
      { after: 2, q: "A bag has 2 green and 2 yellow marbles. What's the chance of green?", choices: ["One fourth", "One half", "Certain"], answer: 1, why: "2 green out of 4 total is 2 out of 4, which is one half." },
    ],
  },

  "Negative Numbers": {
    hook: "Have you ever heard a weather report say it's minus 5 degrees? How can it be less than zero?",
    steps: [
      { title: "The big idea", text: "Negative numbers are numbers less than zero. Imagine a number line, with zero in the middle. Counting numbers go to the right: 1, 2, 3. Negative numbers go to the left: minus 1, minus 2, minus 3. They're like the basement floors of a building, below the ground floor." },
      { title: "Let's try one", text: "Think of a thermometer. If it's 3 degrees and it gets 5 degrees colder, you go down 5 steps: 2, 1, 0, minus 1, minus 2. Now it's minus 2 degrees! Going below zero is totally normal in cold places." },
      { title: "Going deeper", text: "On the number line, numbers get smaller as you go left. So minus 10 is smaller than minus 2, even though 10 looks bigger. Think of it like owing money: owing 10 dollars is worse than owing 2! Adding a negative number is the same as subtracting. 5 plus minus 3 is the same as 5 minus 3, which is 2." },
      { title: "Level up", text: "Subtracting a negative is like adding. 4 minus minus 2 equals 6. Taking away a debt makes you richer! For multiplying, a negative times a positive is negative, but a negative times a negative is positive. So minus 3 times minus 4 is 12. Think of it as reversing a reverse, which takes you back to forward!" },
    ],
    quizzes: [
      { after: 1, q: "It's 2 degrees and drops by 5 degrees. What's the temperature now?", choices: ["3", "Minus 3", "Minus 7"], answer: 1, why: "Count down 5 from 2: 1, 0, minus 1, minus 2, minus 3." },
      { after: 2, q: "Which is smaller: minus 8 or minus 1?", choices: ["Minus 8", "Minus 1", "They're equal"], answer: 0, why: "Minus 8 is farther left on the number line, so it's smaller." },
    ],
  },

  "Coordinates and Graphs": {
    hook: "Have you ever played Battleship and called out B5? You were using coordinates!",
    steps: [
      { title: "The big idea", text: "Coordinates are like an address for a spot on a grid. Imagine a city with streets going across and avenues going up. If I say meet me at 3rd street and 5th avenue, you know exactly where to go. Two numbers are all you need!" },
      { title: "Let's try one", text: "On a math grid, the line going across is called the x axis, and the line going up is the y axis. They meet at a point called the origin, which is 0, 0. To find the point 4, 2, start at the origin, go 4 steps across, then 2 steps up. Always across first, then up. Like walking into a building before you take the elevator!" },
      { title: "Going deeper", text: "Graphs turn numbers into pictures so we can spot patterns quickly. A bar graph compares amounts, like favorite ice cream flavors. A line graph shows change over time, like your height every year. If the line goes up, things are growing. If it goes down, they're shrinking." },
      { title: "Level up", text: "The grid also has negative numbers, going left and down from the origin, so it splits into 4 sections called quadrants. When you plot points that follow a rule, like y equals 2 times x, they make a pattern, here a straight line. That connection between rules and pictures is the start of algebra and graphing, which scientists use to see how anything changes." },
    ],
    quizzes: [
      { after: 1, q: "To plot the point 3, 5, which way do you go first?", choices: ["5 up", "3 across", "3 up"], answer: 1, why: "The first number is always across, along the x axis." },
      { after: 2, q: "Which graph is best for showing temperature over a week?", choices: ["Line graph", "Pie chart", "Map"], answer: 0, why: "Line graphs show how something changes over time." },
    ],
  },

  "Circles and Pi": {
    hook: "There's a magic number hiding inside every circle in the universe. It's called pi!",
    steps: [
      { title: "The big idea", text: "A circle is a perfectly round shape where every point on the edge is the same distance from the center. That distance from the center to the edge is called the radius. All the way across through the center is the diameter, which is 2 radiuses." },
      { title: "Let's try one", text: "Take a can and wrap a string around it once. Then measure that string against the can's width. You'll find the string is a little more than 3 times longer! It's always about 3.14 times, for every circle, big or small. That number is called pi." },
      { title: "Going deeper", text: "The distance around a circle is called the circumference, and it equals pi times the diameter. So a wheel with a diameter of 10 centimeters rolls about 31.4 centimeters every turn. Pi never ends! Its digits go on forever, 3.14159 and so on, without ever repeating a pattern." },
      { title: "Level up", text: "The area of a circle is pi times the radius times the radius. That's why a 16 inch pizza has 4 times the area of an 8 inch pizza, not just double! Pi shows up all over science, in waves, planets' orbits, and even the shape of rivers. Some people celebrate Pi Day on March 14th, which is 3, 14!" },
    ],
    quizzes: [
      { after: 0, q: "If a circle's radius is 5, what is its diameter?", choices: ["5", "10", "2.5"], answer: 1, why: "The diameter is two radiuses, so 5 plus 5 is 10." },
      { after: 2, q: "About how many times longer is a circle's circumference than its diameter?", choices: ["2 times", "About 3.14 times", "10 times"], answer: 1, why: "That ratio is pi, about 3.14, for every circle." },
    ],
  },

  Algebra: {
    hook: "What if math had a mystery box, and your job was to figure out what's inside? That's algebra!",
    steps: [
      { title: "The big idea", text: "Algebra uses letters to stand for numbers we don't know yet. Imagine a box with a hidden number of marbles. If the box plus 3 more marbles makes 10, how many are in the box? 7! In algebra, we'd write it as x plus 3 equals 10, and x is the mystery number." },
      { title: "Let's try one", text: "Let's solve x plus 5 equals 12. Think of a balance scale. To find x, we need to get it alone. If we take 5 away from the left side, we must take 5 away from the right side too, to keep it balanced. So x equals 12 minus 5, which is 7. Check it: 7 plus 5 is 12. Yes!" },
      { title: "Going deeper", text: "The golden rule of algebra is: whatever you do to one side, do to the other. For 3 times x equals 15, divide both sides by 3, and x equals 5. For 2 x plus 1 equals 9, first subtract 1 from both sides to get 2 x equals 8, then divide by 2. So x equals 4. Undo things in reverse order, like unwrapping a present." },
      { title: "Level up", text: "Letters can also describe rules that work for every number. If tickets cost 8 dollars each, the total cost is 8 times n, where n is the number of tickets. That's called a formula. Scientists write laws of nature this way, and programmers use variables, which are just like algebra letters, in every app and game you use." },
    ],
    quizzes: [
      { after: 1, q: "If x plus 4 equals 10, what is x?", choices: ["6", "14", "4"], answer: 0, why: "Take 4 from both sides: x equals 10 minus 4, which is 6." },
      { after: 2, q: "If 4 times x equals 20, what is x?", choices: ["16", "5", "80"], answer: 1, why: "Divide both sides by 4: x equals 20 divided by 4, which is 5." },
    ],
  },

  Statistics: {
    hook: "How does a streaming app know which shows you'll love? It uses statistics!",
    steps: [
      { title: "The big idea", text: "Statistics is the math of learning from information, which we call data. Imagine asking everyone in your class their favorite pet. Collecting those answers, counting them, and figuring out what they tell you is statistics!" },
      { title: "Let's try one", text: "Say 12 kids chose dogs, 8 chose cats, and 5 chose fish. You could draw a bar graph with three bars, and instantly see dogs are the most popular. Organizing data in tables and charts helps us see patterns that are hard to spot in a long list." },
      { title: "Going deeper", text: "Statisticians describe data with a few key numbers. The mean, median, and mode tell you what's typical. The range, the biggest minus the smallest, tells you how spread out the data is. Two classes might have the same average test score, but very different ranges." },
      { title: "Level up", text: "Usually you can't ask everyone, so you ask a sample, a smaller group, and use it to estimate the whole population. That's how polls predict elections from just a few thousand people. But samples must be random and fair, or they mislead. And remember: when two things happen together, it doesn't prove one causes the other. Ice cream sales and sunburns rise together, because of summer, not each other!" },
    ],
    quizzes: [
      { after: 1, q: "What kind of chart quickly shows which pet is most popular?", choices: ["Bar graph", "Number line", "Clock"], answer: 0, why: "The tallest bar in a bar graph shows the most popular choice." },
      { after: 2, q: "Test scores are 60, 75, and 90. What's the range?", choices: ["30", "75", "225"], answer: 0, why: "The range is the biggest minus the smallest: 90 minus 60 is 30." },
    ],
  },

  Exponents: {
    hook: "If you doubled one grain of rice every day for a month, you'd have more rice than the whole world! That's the power of exponents.",
    steps: [
      { title: "The big idea", text: "An exponent is a short way to show multiplying the same number over and over. Instead of writing 2 times 2 times 2, we write 2 to the power of 3. The big number, 2, is the base. The small raised number, 3, tells you how many times to use it. And it equals 8." },
      { title: "Let's try one", text: "Let's find 3 to the power of 2. That means 3 times 3, which is 9. We call that 3 squared, because it's the area of a square with sides of 3. And 4 to the power of 3, or 4 cubed, is 4 times 4 times 4, which is 64, the volume of a cube with sides of 4." },
      { title: "Going deeper", text: "Powers of 10 are super handy. 10 to the power of 2 is 100, and 10 to the power of 6 is a million, a 1 followed by 6 zeros. Scientists write huge numbers this way. Also, multiplying powers with the same base is easy: just add the exponents. 2 cubed times 2 squared is 2 to the 5, which is 32." },
      { title: "Level up", text: "Exponents describe things that grow really fast. If bacteria double every hour, after 10 hours one becomes 2 to the 10, which is 1024. That's called exponential growth. Exponents can be zero and negative too. Anything to the power of 0 is 1, and 10 to the power of minus 1 is one tenth. That's how scientists write super tiny numbers, like the size of an atom." },
    ],
    quizzes: [
      { after: 1, q: "What is 5 squared?", choices: ["10", "25", "55"], answer: 1, why: "5 squared means 5 times 5, which is 25." },
      { after: 2, q: "How do you write a million as a power of 10?", choices: ["10 to the 3", "10 to the 6", "10 to the 9"], answer: 1, why: "A million has 6 zeros, so it's 10 to the power of 6." },
    ],
  },

  "Square Roots": {
    hook: "If a square garden has an area of 49 square meters, how long is each side? Square roots can tell you!",
    steps: [
      { title: "The big idea", text: "A square root asks a backwards question: what number times itself makes this number? Imagine 9 tiles arranged in a perfect square. It'd be 3 tiles on each side, since 3 times 3 is 9. So the square root of 9 is 3." },
      { title: "Let's try one", text: "What's the square root of 25? Ask yourself: what number times itself is 25? 5 times 5 is 25, so the square root of 25 is 5. Numbers like 1, 4, 9, 16, and 25 are called perfect squares, because their square roots are whole numbers." },
      { title: "Going deeper", text: "Square roots undo squaring, just like subtraction undoes addition. Most numbers aren't perfect squares, so their roots are decimals. The square root of 2 is about 1.414, and its digits go on forever. To estimate, find the nearest perfect squares. The square root of 50 is just over 7, because 7 times 7 is 49." },
      { title: "Level up", text: "Square roots appear in the Pythagorean theorem, which finds the long side of a right triangle, and in formulas for speed, distance, and gravity. Every positive number actually has two square roots: 3 times 3 is 9, but so is minus 3 times minus 3. And what about the square root of minus 1? Mathematicians invented imaginary numbers to answer that, and engineers use them to design electronics!" },
    ],
    quizzes: [
      { after: 1, q: "What is the square root of 16?", choices: ["4", "8", "256"], answer: 0, why: "4 times 4 is 16, so the square root of 16 is 4." },
      { after: 2, q: "The square root of 30 is between which two numbers?", choices: ["3 and 4", "5 and 6", "15 and 16"], answer: 1, why: "5 times 5 is 25 and 6 times 6 is 36, and 30 is in between." },
    ],
  },

  "Pythagorean Theorem": {
    hook: "There's a 2500 year old secret about triangles that builders still use every day. Want to hear it?",
    steps: [
      { title: "The big idea", text: "This theorem is about right triangles, which are triangles with one square corner, like the corner of a book. The two sides that make the square corner are called the legs. The long slanted side across from the corner is called the hypotenuse." },
      { title: "Let's try one", text: "Here's the secret. Draw a square on each side of a right triangle. The areas of the two small squares always add up to exactly the area of the big square! Take a triangle with legs 3 and 4. 3 squared is 9, and 4 squared is 16. 9 plus 16 is 25. And the square root of 25 is 5, so the long side is 5!" },
      { title: "Going deeper", text: "We write it as a squared plus b squared equals c squared, where a and b are the legs and c is the hypotenuse. If you know any two sides, you can find the third. If the hypotenuse is 13 and one leg is 5, then 13 squared minus 5 squared is 169 minus 25, which is 144. The square root of 144 is 12." },
      { title: "Level up", text: "It works backwards too. If three sides fit the rule, the triangle must have a right angle. Builders use a 3, 4, 5 triangle with a measuring tape to check corners are perfectly square. The theorem also finds the straight-line distance between any two points on a map or graph, which is how GPS and video games measure distance." },
    ],
    quizzes: [
      { after: 0, q: "What's the longest side of a right triangle called?", choices: ["The leg", "The hypotenuse", "The base"], answer: 1, why: "The hypotenuse is across from the right angle, and it's always the longest side." },
      { after: 2, q: "A right triangle has legs 6 and 8. How long is the hypotenuse?", choices: ["10", "14", "48"], answer: 0, why: "36 plus 64 is 100, and the square root of 100 is 10." },
    ],
  },

  "Linear Equations": {
    hook: "If you earn 10 dollars every week, can you predict how much you'll have in a year? Linear equations make it easy!",
    steps: [
      { title: "The big idea", text: "A linear relationship is one that changes by the same amount every time. Imagine you start with 5 dollars and save 3 dollars every week. Week 1, you have 8. Week 2, 11. Week 3, 14. It grows by 3 every single step. If you graph it, the dots line up in a perfectly straight line!" },
      { title: "Let's try one", text: "We can write that savings rule as an equation: y equals 3 x plus 5. Here x is the number of weeks, and y is your money. Want to know week 10? Put 10 in for x: 3 times 10 is 30, plus 5 is 35 dollars. The equation predicts any week instantly!" },
      { title: "Going deeper", text: "Every line can be written as y equals m x plus b. The number m is the slope, which tells you how steep the line is, or how much y changes each step. The number b is the starting value, where the line crosses the y axis. A bigger slope means a steeper line. A negative slope means the line goes downhill, like a phone battery draining." },
      { title: "Level up", text: "When two lines cross, the crossing point solves both equations at once. That's called a system of equations. Say one phone plan costs 20 dollars plus 5 per gigabyte, and another costs 30 plus 3 per gigabyte. They cost the same at 5 gigabytes, where the lines cross. Use more data than that, and the second plan is cheaper. Businesses solve problems like this every day." },
    ],
    quizzes: [
      { after: 1, q: "For y equals 2 x plus 1, what is y when x is 4?", choices: ["9", "7", "6"], answer: 0, why: "2 times 4 is 8, plus 1 is 9." },
      { after: 2, q: "In y equals 5 x plus 3, what is the slope?", choices: ["3", "5", "8"], answer: 1, why: "The slope is the number multiplying x, which is 5." },
    ],
  },
};
