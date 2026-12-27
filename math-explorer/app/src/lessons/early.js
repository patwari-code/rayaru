// Step-by-step lessons: each one starts from zero and climbs to more advanced ideas.
// Written to be spoken aloud: short sentences, no symbols, talking *to* the child.
//
// Shape: { hook, steps: [4 x { title, text }], quizzes: [{ after, q, choices, answer, why }] }
// `after` = index of the step the quiz follows.

export const EARLY_LESSONS = {
  Addition: {
    hook: "Have you ever counted all your toys after getting a new one? Then you've already done addition!",
    steps: [
      { title: "The big idea", text: "Addition means putting things together to find out how many there are in all. Imagine you have 2 apples in one hand and 1 apple in the other. Put them in a bowl, count them, and you get 3. That's addition! We say 2 plus 1 equals 3." },
      { title: "Let's try one", text: "Let's say you have 4 stickers, and your friend gives you 3 more. Start at 4 and count up 3 more: 5, 6, 7. You have 7 stickers! Counting on from the bigger number is a super quick trick." },
      { title: "Going deeper", text: "Here's something cool. The order doesn't matter when you add. 3 plus 5 is 8, and 5 plus 3 is also 8. And when numbers get big, like 25 plus 13, we add the ones first, 5 plus 3 is 8, then the tens, 2 tens plus 1 ten is 3 tens. So the answer is 38." },
      { title: "Level up", text: "Sometimes the ones add up to 10 or more. In 27 plus 15, the ones make 7 plus 5, which is 12. We keep the 2 and carry the 10 over to the tens. Then 2 tens plus 1 ten plus the carried ten makes 4 tens. So 27 plus 15 is 42. Carrying is how grown-ups add huge numbers, even in the millions!" },
    ],
    quizzes: [
      { after: 0, q: "You have 3 balloons and get 2 more. How many do you have now?", choices: ["4", "5", "6"], answer: 1, why: "3 plus 2 equals 5. Count on: 4, 5!" },
      { after: 2, q: "What is 20 plus 14?", choices: ["34", "24", "43"], answer: 0, why: "Add the tens, 2 tens plus 1 ten is 3 tens, then the ones, 0 plus 4 is 4. That's 34." },
    ],
  },

  Subtraction: {
    hook: "Ever eaten some of your snack and wondered how much is left? That's subtraction!",
    steps: [
      { title: "The big idea", text: "Subtraction means taking some away and seeing what's left. If you have 5 cookies and you eat 2, you count what's left: 3 cookies. We say 5 minus 2 equals 3." },
      { title: "Let's try one", text: "Imagine 9 birds sitting on a fence. 4 of them fly away. To find how many are left, start at 9 and count back 4: 8, 7, 6, 5. There are 5 birds still on the fence!" },
      { title: "Going deeper", text: "Subtraction is like addition going backwards. If 6 plus 4 is 10, then 10 minus 4 is 6. So if you know your addition facts, you secretly know subtraction too! Subtraction can also find the difference between two things, like how much taller you are than your little brother." },
      { title: "Level up", text: "When the top digit is too small, we borrow. In 42 minus 17, you can't take 7 from 2. So borrow one ten from the 4 tens. Now you have 12 ones, and 12 minus 7 is 5. You have 3 tens left, and 3 tens minus 1 ten is 2 tens. So the answer is 25." },
    ],
    quizzes: [
      { after: 0, q: "You have 6 crayons and give away 2. How many are left?", choices: ["3", "4", "8"], answer: 1, why: "6 minus 2 equals 4. Count back: 5, 4!" },
      { after: 2, q: "If 7 plus 5 is 12, what is 12 minus 5?", choices: ["5", "7", "17"], answer: 1, why: "Subtraction undoes addition, so 12 minus 5 takes you back to 7." },
    ],
  },

  Multiplication: {
    hook: "What if you could count really fast without counting one by one? That's what multiplication does!",
    steps: [
      { title: "The big idea", text: "Multiplication is a shortcut for adding the same number again and again. Picture 3 bags, and each bag has 2 candies. You could add 2 plus 2 plus 2, which is 6. Or you can say 3 times 2 equals 6. Same answer, much faster!" },
      { title: "Let's try one", text: "Imagine a box of eggs with 2 rows, and each row has 6 eggs. That's 2 groups of 6. So 2 times 6 equals 12 eggs. Lining things up in rows like this is called an array, and it makes multiplying easy to see." },
      { title: "Going deeper", text: "Just like adding, order doesn't matter. 4 times 5 is 20, and 5 times 4 is also 20. Turn the rows sideways and it's the same eggs! There are also fun patterns. Anything times 1 stays the same, anything times 0 is 0, and times 10 just adds a 0 on the end, so 7 times 10 is 70." },
      { title: "Level up", text: "To multiply bigger numbers, break them into parts. For 6 times 14, think of 14 as 10 plus 4. 6 times 10 is 60, and 6 times 4 is 24. Add them up, 60 plus 24, and you get 84. Breaking numbers apart like this is a trick mathematicians use all the time." },
    ],
    quizzes: [
      { after: 0, q: "There are 4 dogs. Each dog has 4 legs. How many legs in all?", choices: ["8", "12", "16"], answer: 2, why: "4 groups of 4 is 4 times 4, which equals 16." },
      { after: 2, q: "What is 9 times 10?", choices: ["19", "90", "910"], answer: 1, why: "Times 10 adds a zero on the end, so 9 becomes 90." },
    ],
  },

  Division: {
    hook: "Have you ever shared something so everyone got the same amount? You were dividing!",
    steps: [
      { title: "The big idea", text: "Division means sharing fairly, so everyone gets the same amount. If you have 6 cookies and 2 friends, you give one to each friend again and again until they're gone. Each friend gets 3. We say 6 divided by 2 equals 3." },
      { title: "Let's try one", text: "Imagine 12 marbles shared among 4 kids. Hand them out one at a time: one for you, one for you, round and round. When they're all gone, each kid has 3 marbles. So 12 divided by 4 is 3." },
      { title: "Going deeper", text: "Division is multiplication backwards. Since 4 times 3 is 12, we know 12 divided by 4 is 3. Sometimes things don't share perfectly. 7 cookies shared by 2 friends gives 3 each, with 1 left over. That leftover is called the remainder." },
      { title: "Level up", text: "For big numbers, we use long division and work one digit at a time. For 84 divided by 4, first share the 8 tens: each group gets 2 tens. Then share the 4 ones: each group gets 1. So the answer is 21. You can check it, because 21 times 4 is 84!" },
    ],
    quizzes: [
      { after: 0, q: "10 stickers shared equally by 2 kids. How many does each kid get?", choices: ["5", "8", "12"], answer: 0, why: "10 divided by 2 equals 5, because 5 plus 5 is 10." },
      { after: 2, q: "What is the remainder when 9 is divided by 2?", choices: ["0", "1", "4"], answer: 1, why: "2 goes into 9 four times, that's 8, with 1 left over." },
    ],
  },

  Fractions: {
    hook: "Have you ever shared a pizza and wanted to know how much you got? Fractions answer that!",
    steps: [
      { title: "The big idea", text: "A fraction is a part of something whole. Imagine a sandwich cut into 2 equal pieces. Each piece is one half. If you cut a pizza into 4 equal slices, each slice is one fourth. The important thing is that the pieces must be equal!" },
      { title: "Let's try one", text: "A fraction has a top number and a bottom number. The bottom number tells how many equal pieces the whole is cut into. The top number tells how many pieces you have. So if a chocolate bar has 8 pieces and you eat 3, you ate three eighths of the bar." },
      { title: "Going deeper", text: "Different fractions can be the same amount! One half of a pizza is the same as two fourths, or four eighths. These are called equivalent fractions. And here's a surprise: the bigger the bottom number, the smaller each piece. One tenth of a cake is smaller than one third, because the cake is cut into more pieces." },
      { title: "Level up", text: "To add fractions, the pieces need to be the same size. One fourth plus two fourths is three fourths, easy! But for one half plus one fourth, first change one half into two fourths. Then two fourths plus one fourth is three fourths. Finding a common bottom number like this lets you add, subtract, and compare any fractions." },
    ],
    quizzes: [
      { after: 0, q: "A pizza is cut into 4 equal slices. You eat 1. What fraction did you eat?", choices: ["One half", "One fourth", "One third"], answer: 1, why: "1 slice out of 4 equal slices is one fourth." },
      { after: 2, q: "Which is bigger: one third or one sixth?", choices: ["One third", "One sixth", "They're the same"], answer: 0, why: "Cutting into 3 pieces makes bigger pieces than cutting into 6, so one third is bigger." },
    ],
  },

  Shapes: {
    hook: "Look around you. Can you spot a circle, a square, or a triangle? Shapes are everywhere!",
    steps: [
      { title: "The big idea", text: "Shapes are the outlines of things. A circle is perfectly round, like a coin. A triangle has 3 straight sides and 3 corners, like a slice of pizza. A square has 4 equal sides, like a window pane. Looking for shapes is like a treasure hunt in your house!" },
      { title: "Let's try one", text: "Let's count. A rectangle, like a door, has 4 sides and 4 corners, but two sides are long and two are short. A hexagon has 6 sides, like a honeycomb cell. To name a shape, just count its sides and corners!" },
      { title: "Going deeper", text: "Some shapes are flat, and some are solid. Flat shapes, like squares, are two dimensional, like drawings on paper. Solid shapes take up space and you can hold them. A cube is like a dice, a sphere is like a ball, and a cylinder is like a soup can. Each solid has faces, edges, and corners." },
      { title: "Level up", text: "Geometry is the math that studies shapes. Mathematicians notice special rules. For example, the 3 angles inside any triangle always add up to 180 degrees. Engineers love triangles because they're super strong and don't squish out of shape. That's why you see them in bridges and towers!" },
    ],
    quizzes: [
      { after: 0, q: "How many sides does a triangle have?", choices: ["3", "4", "5"], answer: 0, why: "Tri means three, so a triangle has 3 sides." },
      { after: 2, q: "Which solid shape is like a ball?", choices: ["Cube", "Sphere", "Cylinder"], answer: 1, why: "A sphere is perfectly round in every direction, just like a ball." },
    ],
  },

  Area: {
    hook: "How much paper would you need to cover your whole desk? Finding that out is called area!",
    steps: [
      { title: "The big idea", text: "Area is how much flat space something covers. Imagine covering a table with sticky notes, with no gaps and no overlaps. The number of sticky notes you need is the table's area. More notes means a bigger area!" },
      { title: "Let's try one", text: "Picture a chocolate bar with 3 rows, and 4 squares in each row. You could count every square, 1, 2, 3, all the way to 12. Or you can multiply: 3 rows times 4 squares is 12 squares. So the area is 12 squares. For any rectangle, area equals length times width!" },
      { title: "Going deeper", text: "We measure area in square units, like square centimeters or square feet. A square foot is a square that's 1 foot long on each side. So a rug 5 feet long and 3 feet wide has an area of 15 square feet. Different shapes have different rules. A triangle's area is half of the rectangle around it." },
      { title: "Level up", text: "For tricky shapes, break them into rectangles and triangles, find each area, then add them up. An L-shaped room is just two rectangles stuck together! And area grows fast. If you double the length and the width of a square, the area doesn't double. It becomes 4 times bigger!" },
    ],
    quizzes: [
      { after: 1, q: "A rectangle is 5 squares long and 2 squares wide. What's its area?", choices: ["7 squares", "10 squares", "12 squares"], answer: 1, why: "Length times width, 5 times 2, is 10 square units." },
      { after: 2, q: "A triangle sits inside a rectangle with an area of 20. What's the triangle's area?", choices: ["10", "20", "40"], answer: 0, why: "A triangle like this covers half of its rectangle, and half of 20 is 10." },
    ],
  },

  Perimeter: {
    hook: "If an ant walked all the way around the edge of your book, how far would it walk? That's perimeter!",
    steps: [
      { title: "The big idea", text: "Perimeter is the distance all the way around the outside of a shape. Imagine walking around the edge of a playground until you're back where you started. The total distance you walked is the perimeter." },
      { title: "Let's try one", text: "Let's find the perimeter of a rectangle that's 6 meters long and 4 meters wide. Walk around: 6, then 4, then 6, then 4. Add them up: 6 plus 4 plus 6 plus 4 equals 20 meters. Easy! Just add up every side." },
      { title: "Going deeper", text: "There are shortcuts. A square has 4 equal sides, so just multiply one side by 4. A square with 5 centimeter sides has a perimeter of 20 centimeters. Be careful not to mix it up with area! Perimeter is the fence around a yard. Area is the grass inside it." },
      { title: "Level up", text: "Here's a puzzle. Two shapes can have the same perimeter but different areas! A long skinny rectangle, 9 by 1, has a perimeter of 20 and an area of 9. A square, 5 by 5, also has a perimeter of 20, but an area of 25. For a fixed amount of fence, a square encloses the most space of any rectangle. Farmers use this trick!" },
    ],
    quizzes: [
      { after: 1, q: "A square has sides of 3 centimeters. What's its perimeter?", choices: ["9", "12", "6"], answer: 1, why: "4 equal sides of 3 make 3 times 4, which is 12 centimeters." },
      { after: 2, q: "Building a fence around a garden is about...", choices: ["Perimeter", "Area", "Volume"], answer: 0, why: "A fence goes around the edge, and the distance around the edge is the perimeter." },
    ],
  },

  Symmetry: {
    hook: "Have you ever folded a paper heart in half and both sides matched? That's symmetry!",
    steps: [
      { title: "The big idea", text: "Something has symmetry when one half is a mirror image of the other half. Look at a butterfly. The left wing and the right wing match perfectly, like a reflection in a mirror." },
      { title: "Let's try one", text: "Imagine drawing a line straight down the middle of the letter A. The left side and the right side match! That middle line is called a line of symmetry. Now try the letter F. No matter where you fold it, the sides don't match. So F has no symmetry." },
      { title: "Going deeper", text: "Some shapes have more than one line of symmetry. A square has 4! You can fold it up and down, side to side, and along both diagonals. A circle has infinitely many, because any line through the middle works. There's also rotational symmetry, when a shape looks the same after you spin it, like a starfish." },
      { title: "Level up", text: "Symmetry shows up in science too. Snowflakes have 6-way symmetry because of how water molecules link together. Artists and architects use symmetry to make things feel balanced. And scientists use symmetry to understand crystals, atoms, and even the laws of physics!" },
    ],
    quizzes: [
      { after: 1, q: "Which letter has a line of symmetry?", choices: ["F", "M", "R"], answer: 1, why: "Fold M down the middle and both halves match." },
      { after: 2, q: "How many lines of symmetry does a square have?", choices: ["2", "4", "1"], answer: 1, why: "Up and down, side to side, and the two diagonals make 4 lines." },
    ],
  },

  Decimals: {
    hook: "Have you ever seen a price like 2 dollars and 50 cents? That dot in 2.50 is a decimal point!",
    steps: [
      { title: "The big idea", text: "Decimals are a way to show parts of a whole, just like fractions. The dot is called the decimal point. Numbers to the left are whole things. Numbers to the right are pieces. So 2.5 means 2 whole pizzas and half of another one." },
      { title: "Let's try one", text: "Think about money. 1 dollar is 100 cents. So 0.25 dollars means 25 cents, a quarter. And 3.75 dollars means 3 whole dollars and 75 cents. Every time you see a price tag, you're reading decimals!" },
      { title: "Going deeper", text: "Each place after the point has a name. The first place is tenths, the second is hundredths, the third is thousandths. So 0.3 is three tenths, and 0.07 is seven hundredths. Here's a trick: 0.5 is the same as 0.50. Adding zeros at the end doesn't change the value, just like 50 cents is half a dollar." },
      { title: "Level up", text: "To add or subtract decimals, line up the decimal points first, then add like normal. 2.5 plus 1.25 becomes 2.50 plus 1.25, which is 3.75. You can also turn fractions into decimals by dividing. One fourth is 1 divided by 4, which is 0.25. Scientists use decimals for super precise measurements, like a race won by 0.01 seconds!" },
    ],
    quizzes: [
      { after: 1, q: "How do you write 3 dollars and 50 cents as a decimal?", choices: ["3.5", "35", "0.35"], answer: 0, why: "3 whole dollars, then 50 hundredths, is 3.50, which is the same as 3.5." },
      { after: 2, q: "Which is bigger: 0.5 or 0.45?", choices: ["0.5", "0.45", "They're equal"], answer: 0, why: "0.5 is the same as 0.50, and 50 hundredths is more than 45 hundredths." },
    ],
  },

  Angles: {
    hook: "Have you ever done a full spin on a skateboard or a half turn? You were making angles!",
    steps: [
      { title: "The big idea", text: "An angle is the amount of turn between two lines that meet at a point. Open a book just a little: that's a small angle. Open it wide: that's a big angle. The point where the lines meet is called the vertex." },
      { title: "Let's try one", text: "We measure angles in degrees. A full spin all the way around is 360 degrees. A half turn is 180 degrees, so you end up facing backwards. And a quarter turn, like the corner of a piece of paper, is 90 degrees. That's called a right angle." },
      { title: "Going deeper", text: "Angles have names. An angle smaller than a right angle is acute, like a sharp pizza tip. An angle bigger than a right angle but less than a straight line is obtuse, like a laptop leaning way back. A perfectly straight line is 180 degrees. We measure angles with a tool called a protractor." },
      { title: "Level up", text: "Angles follow cool rules. The three angles inside any triangle always add up to 180 degrees. The four angles inside any rectangle add up to 360. And when two lines cross, the opposite angles are always equal. Pilots, builders, and video game designers use these rules every single day." },
    ],
    quizzes: [
      { after: 1, q: "How many degrees is a full spin?", choices: ["90", "180", "360"], answer: 2, why: "A complete turn all the way around is 360 degrees." },
      { after: 2, q: "An angle smaller than a right angle is called...", choices: ["Obtuse", "Acute", "Straight"], answer: 1, why: "Acute angles are less than 90 degrees, sharp and pointy." },
    ],
  },

  "Prime Numbers": {
    hook: "Some numbers are like the building blocks of all other numbers. They're called prime numbers!",
    steps: [
      { title: "The big idea", text: "Imagine you have some cookies, and you want to arrange them in a neat rectangle with more than one row. With 6 cookies, you can make 2 rows of 3. But with 7 cookies, you can't! The only way is one long line. Numbers like 7 are called prime numbers." },
      { title: "Let's try one", text: "A prime number can only be divided evenly by 1 and itself. Let's check 5. Can 2 go into 5 evenly? No. 3? No. 4? No. So 5 is prime! Now check 9. 3 times 3 is 9, so 9 is not prime. The first few primes are 2, 3, 5, 7, 11, and 13." },
      { title: "Going deeper", text: "Numbers that aren't prime are called composite, because they're made of smaller numbers multiplied together. 12 is 2 times 2 times 3. Every whole number bigger than 1 is either prime, or can be built by multiplying primes. That's why primes are like the atoms of numbers! Fun fact: 2 is the only even prime number." },
      { title: "Level up", text: "There are infinitely many prime numbers. A Greek mathematician named Euclid proved that over 2000 years ago! Today, computers protect your passwords and online shopping using giant prime numbers with hundreds of digits. Multiplying two huge primes is easy, but working backwards to find them is so hard that hackers can't crack it." },
    ],
    quizzes: [
      { after: 1, q: "Which of these is a prime number?", choices: ["8", "11", "15"], answer: 1, why: "11 can only be divided evenly by 1 and 11." },
      { after: 2, q: "What is the only even prime number?", choices: ["2", "4", "10"], answer: 0, why: "Every other even number can be divided by 2, so only 2 itself is prime." },
    ],
  },

  Volume: {
    hook: "How many ice cubes could fit in your lunchbox? That's a question about volume!",
    steps: [
      { title: "The big idea", text: "Volume is how much space something takes up, or how much it can hold. A bathtub holds more water than a cup, so it has a bigger volume. Area covers flat space, but volume fills up space in 3 directions: long, wide, and tall." },
      { title: "Let's try one", text: "Imagine filling a box with little sugar cubes. The bottom layer is 4 cubes long and 3 cubes wide, so that's 12 cubes. If the box is 2 layers tall, you have 12 times 2, which is 24 cubes. So the volume is 24 cubic units. For any box, volume is length times width times height." },
      { title: "Going deeper", text: "We measure volume in cubic units, like cubic centimeters. For liquids we often use liters and milliliters. Here's a neat fact: 1 cubic centimeter holds exactly 1 milliliter of water. So a box 10 centimeters on each side holds 1000 milliliters, which is exactly 1 liter!" },
      { title: "Level up", text: "Other shapes have their own formulas. A cylinder, like a can, is the area of the circle on the bottom times its height. A cone holds exactly one third of the cylinder around it, which is why ice cream cones hold less than you think! And volume grows really fast. Double every side of a box, and its volume gets 8 times bigger." },
    ],
    quizzes: [
      { after: 1, q: "A box is 2 long, 2 wide, and 2 tall. What's its volume?", choices: ["6", "8", "4"], answer: 1, why: "2 times 2 times 2 equals 8 cubic units." },
      { after: 2, q: "How much water fits in 1 cubic centimeter?", choices: ["1 milliliter", "1 liter", "10 milliliters"], answer: 0, why: "1 cubic centimeter holds exactly 1 milliliter." },
    ],
  },
};
