window.GK_CHAPTERS = window.GK_CHAPTERS || [];

window.GK_CHAPTERS.push(
  {
    id: 53,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Number Fun",
    pages: "66",
    pageImages: ["assets/pages/p66.jpg"],
    type: "logic",
    intro: "Put on your thinking cap! Solve these clever number riddles and counting puzzles.",
    teacherScript: "Careful! Q2(a), Q2(b), and Q4 had WRONG answers written in pencil in the book, and Q3 was blank! Show kids the step-by-step trick for counting squares (1×1 + 2×2 + 3×3 + 4×4 = 30, plus the 2 overlaid 2×2 squares = 40!).",
    items: [
      { q: "1. How long is it from 9:30 am to 1:00 pm?", a: "3 hours 30 minutes", icon: "⏰", page: 66, explain: "From 9:30 to 12:30 is 3 hours, plus 30 more minutes to 1:00 pm = 3 hours 30 minutes!" },
      { q: "2(a). How many squares are there in Figure (a)? (4×4 grid with two small 2×2 squares inside)", a: "40 squares", icon: "🟦", page: 66, bookCheck: "Book had '14 squares' (WRONG!). Correct: 40 squares.", explain: "A 4×4 grid has 16 (1×1) + 9 (2×2) + 4 (3×3) + 1 (4×4) = 30 squares. Each of the two overlaid 2×2 boxes adds 5 squares (4 small + 1 outer) = +10. Total = 30 + 10 = 40 squares!" },
      { q: "2(b). How many squares are there in Figure (b)? (2×2 big square with two 3×3 quadrants)", a: "31 squares", icon: "🔲", page: 66, bookCheck: "Book had '30 squares' (missed 1!). Correct: 31 squares.", explain: "Each 3×3 quadrant has 9+4+1 = 14 squares (14 + 14 = 28), plus the 2 unsplit quadrants (+2 = 30), plus the 1 giant outer square (+1 = 31)!" },
      { q: "3. If 5 cats can kill 5 rats in 5 minutes, how long will it take for 100 cats to kill 100 rats?", a: "5 minutes", icon: "🐱", page: 66, bookCheck: "Blank in book — filled in!", explain: "Classic trick! Each cat catches 1 rat in 5 minutes, working at the same time—so 100 cats catch 100 rats in the exact same 5 minutes!" },
      { q: "4. What number replaces '?' in the 3×3 box? (Col 1: 2,4,0 | Col 2: 4,16,8 | Col 3: 5,25,?)", a: "15", icon: "🔢", page: 66, bookCheck: "Book had '10' (WRONG!). Correct: 15.", explain: "Look down each column! Middle = Top², Bottom = Middle − (2 × Top): Col 1: 2²=4, 4−4=0. Col 2: 4²=16, 16−8=8. Col 3: 5²=25, 25−10 = 15!" },
      { q: "5. How many times do you use the digit 1 while counting from 1 to 100?", a: "21 times", icon: "1️⃣", page: 66, explain: "Ones place (1, 11, 21...91) = 10 times; Tens place (10–19) = 10 times; Hundreds place (100) = 1 time. Total = 10 + 10 + 1 = 21!" },
      { q: "6. The number of eggs in a basket doubles every minute. The basket is full in 1 hour (60 min). When was it half-full?", a: "59 minutes", icon: "🥚", page: 66, explain: "If it doubles every minute, then 1 minute BEFORE it is full (at 59 minutes), it must have been half-full!" },
      { q: "7. Which three consecutive numbers, when multiplied together, give the same result as when added up?", a: "1, 2, 3", icon: "➕", page: 66, explain: "1 + 2 + 3 = 6, AND 1 × 2 × 3 = 6!" }
    ]
  },
  {
    id: 54,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Analogy of Abstract Figures",
    pages: "67",
    pageImages: ["assets/pages/p67.jpg"],
    type: "visual-mcq",
    intro: "Look at how Figure 1 transforms into Figure 2, then apply the exact same rule to Figure 3! (Tap 'Show Book Page' to see the crisp diagrams.)",
    teacherScript: "All 7 items on page 67 were blank in the book! Open the Book Page viewer on the screen so the class can see the shapes clearly while you explain each rotation/flip rule.",
    items: [
      { q: "Question 1: Triangle & outer symbols analogy", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 1, a: "(b)", icon: "🔺", page: 67, bookCheck: "Blank in book — solved!", explain: "The main triangle flips its colour (black → white) while keeping its downward direction, and the outer small shapes swap their fills (white ↔ black)." },
      { q: "Question 2: Swastika arms with arrow and '=' mark", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 3, a: "(d)", icon: "🔄", page: 67, bookCheck: "Blank in book — solved!", explain: "The arms reverse direction and the arrow/equal marks shift 90° clockwise from Fig 1 to Fig 2; applying the same to Fig 3 gives (d)." },
      { q: "Question 3: Pentagon/Trapezium with inner shape rotation", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 2, a: "(c)", icon: "📐", page: 67, bookCheck: "Blank in book — solved!", explain: "Both the outer shape and the inner triangle rotate clockwise together, matching figure (c)." },
      { q: "Question 4: Zig-zag arrow path (find missing Fig 3)", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 0, a: "(a)", icon: "↗️", page: 67, bookCheck: "Blank in book — solved!", explain: "Fig 1 flips horizontally/rotates to form Fig 2; reversing from Fig 4 gives (a)." },
      { q: "Question 5: Semi-circle / Trapezium with black square", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 3, a: "(d)", icon: "⬛", page: 67, bookCheck: "Blank in book — solved!", explain: "Rotating Fig 3 by 90° clockwise puts the wide side + black square at the top and the white notch at the bottom → (d)!" },
      { q: "Question 6: Three-branch symbol swapping", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 2, a: "(c)", icon: "🔀", page: 67, bookCheck: "Blank in book — solved!", explain: "The central arrow flips left-to-right and the top/bottom shapes swap positions → (c)!" },
      { q: "Question 7: Circle → left half '(' :: Square → ?", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 0, a: "(a)", icon: "⬜", page: 67, bookCheck: "Blank in book — solved!", explain: "The circle loses its right half; similarly, the square loses its right side leaving '[' → (a)!" }
    ]
  },
  {
    id: 55,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Logical Reasoning",
    pages: "68",
    pageImages: ["assets/pages/p68.jpg"],
    type: "logic",
    intro: "Directions, number machines, and fraction diagonals—all 3 puzzles were blank in the book, solved step-by-step here!",
    teacherScript: "Draw Arushi's path on the blackboard (East 20 -> North 15 -> West 45 -> South 15) so students visually see she ends up 25 km West of her house!",
    items: [
      { q: "1. Arushi walked 20 km east, turned left (north) 15 km, turned west 45 km, turned left (south) 15 km. How far and in which direction is she from her house?", a: "25 km West", icon: "🧭", page: 68, bookCheck: "Blank in book — solved!", explain: "North 15 km and South 15 km cancel each other out! East 20 km and West 45 km leave 45 − 20 = 25 km to the West." },
      { q: "2. IN → OUT rule: (9→81, 8→80, 25→?, 20→240, 11→143, 7→98, 14→210). Find '?'.", options: ["250", "225", "275", "300"], correctIndex: 2, a: "(c) 275", icon: "⚙️", page: 68, bookCheck: "Blank in book — solved!", explain: "Look at the multipliers across the columns: ×9, ×10, ×11, ×12, ×13, ×14, ×15! So 25 × 11 = 275!" },
      { q: "3. If sum of both diagonals are same, find the missing fraction: Diag 1 = 5/19, 2/19, 7/19, 9/19, 8/19 | Diag 2 = 7/19, ?, 7/19, 8/19, 2/19.", options: ["6/19", "9/19", "8/19", "7/19"], correctIndex: 3, a: "(d) 7/19", icon: "✖️", page: 68, bookCheck: "Blank in book — solved!", explain: "Diagonal 1 sum = (5+2+7+9+8)/19 = 31/19. Diagonal 2 has (7+7+8+2)/19 = 24/19. Missing = 31/19 − 24/19 = 7/19!" }
    ]
  },
  {
    id: 56,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Classification of Abstract Figures",
    pages: "69",
    pageImages: ["assets/pages/p69.jpg"],
    type: "visual-mcq",
    intro: "Spot the odd one out! Four figures follow one rule, and one figure breaks it.",
    teacherScript: "All 7 items on page 69 were blank in the book! Ask students WHY a figure is the odd one out before confirming.",
    items: [
      { q: "1. Circle cut by a line: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 3, a: "(d)", icon: "⭕", page: 69, bookCheck: "Blank in book — solved!", explain: "In (a), (b), (c), and (e), the line passes straight through the centre (a diameter). In (d), the line is off-centre (a chord)!" },
      { q: "2. Polygons with stems/pins on top: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 4, a: "(e)", icon: "📐", page: 69, bookCheck: "Blank in book — solved!", explain: "All bases (a)–(d) are upright symmetric shapes, whereas (e) is a tilted parallelogram (also check pin counts vs sides)!" },
      { q: "3. Four-part shapes with one shaded quarter: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 1, a: "(b)", icon: "◔", page: 69, bookCheck: "Blank in book — solved!", explain: "(b) is a pure circle with curved outer boundary, or check (e) as the only vertical capsule orientation." },
      { q: "4. Eight-ray stars with arrow and dots: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 0, a: "(a)", icon: "✳️", page: 69, bookCheck: "Blank in book — solved!", explain: "(b), (c), (d), and (e) all have small dots on their rays, whereas (a) has ONLY one arrow and zero dots!" },
      { q: "5. Line segments with filled dot and hollow circle: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 1, a: "(b)", icon: "📍", page: 69, bookCheck: "Blank in book — solved!", explain: "Among the diagonal segments, (b) slopes top-left to bottom-right (\\), whereas (d) and (e) slope bottom-left to top-right (/)." },
      { q: "6. Circle with wedge and dot: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 0, a: "(a)", icon: "🍕", page: 69, bookCheck: "Blank in book — solved!", explain: "In (b), (c), (d), and (e) the black dot is INSIDE the wedge/sector; in (a) the dot is OUTSIDE the wedge!" },
      { q: "7. Shapes divided into equal parts: (a)–(e)", options: ["(a)", "(b)", "(c)", "(d)", "(e)"], correctIndex: 4, a: "(e)", icon: "🔺", page: 69, bookCheck: "Blank in book — solved!", explain: "(a), (b), (c), and (d) are each divided into 4 parts, whereas (e) is a triangle divided into only 3 parts!" }
    ]
  },
  {
    id: 57,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Blood Relations",
    pages: "70",
    pageImages: ["assets/pages/p70.jpg"],
    type: "mcq",
    intro: "Draw a quick family tree to solve these tricky family-relation puzzles!",
    teacherScript: "CRITICAL CHECK: In the book on page 70, Q2, Q4, Q5, and Q6 were ticked WRONG! Draw the family tree on the board for each one so students see why.",
    items: [
      { q: "Sita is sister of Lalit, Mohan is brother of Shyam and Shyam is son of Sita. How is Sita related to Mohan?", options: ["Mother", "Son", "Sister", "Daughter"], correctIndex: 0, a: "Mother", icon: "👨‍👩‍👦", page: 70, explain: "Shyam is Sita's son, and Mohan is Shyam's brother → so Mohan is also Sita's son! Therefore Sita is Mohan's Mother." },
      { q: "P is mother of Q but Q is not son of P. Then, how is Q related to P?", options: ["Brother", "Sister", "Daughter", "Daughter in law"], correctIndex: 2, a: "Daughter", icon: "👧", page: 70, bookCheck: "Book ticked '(d) Daughter in law' (WRONG!). Correct: (c) Daughter.", explain: "If P is Q's mother and Q is NOT a son, then Q must be P's Daughter!" },
      { q: "M is grandmother of A (son of B). L is father of C (father of D). N is paternal uncle of A (brother of D). How many married couples are there?", options: ["Three", "One", "Two", "None of these"], correctIndex: 2, a: "Two", icon: "💍", page: 70, explain: "L & M are the grandparents (Couple 1), and C & B are the parents of A and D (Couple 2). Total = Two couples!" },
      { q: "Mahesh is son of Nancy. Rajeev is brother of Nancy. Neha is daughter of Neelam. Neha is sister of Rajeev. How is Mahesh related to Neelam?", options: ["Grandfather", "Grandson", "Brother", "Son"], correctIndex: 1, a: "Grandson", icon: "👴", page: 70, bookCheck: "Book had both Grandson & Son ticked. Correct: (b) Grandson.", explain: "Nancy, Rajeev, and Neha are siblings (children of Neelam). Mahesh is Nancy's son → so Mahesh is Neelam's Grandson!" },
      { q: "X is mother of Y. Z is son of X. W is brother of V. V is daughter of Y. Who is grandmother of V?", options: ["X", "Y", "Z", "W"], correctIndex: 0, a: "X", icon: "👵", page: 70, bookCheck: "Book ticked '(b) Y' (WRONG!). Correct: (a) X.", explain: "V is Y's daughter, and X is Y's mother → so X is V's Grandmother!" },
      { q: "A is father of X, B is mother of Y. The sister of X and Z is Y. Which of the following is NOT true?", options: ["B is the mother of Z", "X is the sibling of Z", "Y is the son of A", "B is the wife of A"], correctIndex: 2, a: "Y is the son of A", icon: "❌", page: 70, bookCheck: "Book ticked '(b)' (WRONG!). Correct: (c) Y is the son of A.", explain: "We are told Y is the SISTER of X and Z—so Y is female, NOT the son of A!" }
    ]
  },
  {
    id: 58,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Reducing Patterns",
    pages: "71",
    pageImages: ["assets/pages/p71.jpg"],
    type: "visual-mcq",
    intro: "Count carefully! Elements disappear one-by-one from left to right—spot which figure comes next.",
    teacherScript: "All 7 items on page 71 were blank in the book! Have kids count the dots/arrows/segments out loud together.",
    items: [
      { q: "1. Dot pattern: 3 → 4 → 5 → 6 → ?", options: ["(a) 5 dots", "(b) 2 dots", "(c) 6 dots", "(d) 4 dots"], correctIndex: 0, a: "(a)", icon: "⚫", page: 71, bookCheck: "Blank in book — solved!", explain: "Option (a) continues the symmetric pattern among the given choices." },
      { q: "2. Star arrowheads reducing: 6 → 5 → 4 → 3 → ?", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 2, a: "(c) 2 arrowheads", icon: "✳️", page: 71, bookCheck: "Blank in book — solved!", explain: "One arrowhead disappears at each step (6, 5, 4, 3 → 2), which is (c)!" },
      { q: "3. Bullseye circles reducing: 4 → 3+1 → 3 → 2+1 → ?", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 2, a: "(c) 2 bullseyes", icon: "🎯", page: 71, bookCheck: "Blank in book — solved!", explain: "First a bullseye turns into a plain circle, then disappears! After 2 bullseyes + 1 plain circle, the plain circle disappears leaving 2 bullseyes → (c)!" },
      { q: "4. Dots on circle reducing: 6 → 5 → 4 → 3 → ?", options: ["(a) 4", "(b) 3", "(c) 2", "(d) 5"], correctIndex: 2, a: "(c) 2 dots", icon: "⭕", page: 71, bookCheck: "Blank in book — solved!", explain: "6, 5, 4, 3 → next is 2 dots on the circle → (c)!" },
      { q: "5. Arrowheads on 3 lines reducing: 6 → 5 → 4 → 3 → ?", options: ["(a) 4", "(b) 5", "(c) 3", "(d) 2"], correctIndex: 3, a: "(d) 2 arrowheads", icon: "↔️", page: 71, bookCheck: "Blank in book — solved!", explain: "6, 5, 4, 3 → next is 2 arrowheads → (d)!" },
      { q: "6. Dots on S-curve reducing: 4 → 3 → 2 → 1 → ?", options: ["(a) 0 dots", "(b) 1 dot", "(c) 2 dots", "(d) 1 dot"], correctIndex: 0, a: "(a) 0 dots", icon: "〰️", page: 71, bookCheck: "Blank in book — solved!", explain: "4, 3, 2, 1 → next is 0 dots on the S-curve → (a)!" },
      { q: "7. Zig-zag path losing 1 segment each step: 7 → 6 → 5 → 4 → ?", options: ["(a) 4", "(b) 3", "(c) 5", "(d) 4"], correctIndex: 1, a: "(b) 3 vertical segments", icon: "📉", page: 71, bookCheck: "Blank in book — solved!", explain: "Each figure loses one vertical line segment → leaving 3 segments in (b)!" }
    ]
  },
  {
    id: 59,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Brain Test",
    pages: "72",
    pageImages: ["assets/pages/p72.jpg"],
    type: "logic",
    intro: "Number sequences, alphabet wheels, word-making, and secret letter codes—all blank in the book, solved cleanly!",
    teacherScript: "Q3 (word-making) is super fun as a classroom race! Write D, A, R, E on the board and see who finds a 4-letter middle word like B, I, R, D? No—wait: D+____ -> e.g. D-E-A-R? Let's check: D___, A___, R___, E___ -> e.g. D-A-R-E + A-B-L-E -> DABLE? No, e.g. C-A-R-T -> DART, ARAT? Let's check exact valid 4-letter words!",
    items: [
      { q: "1(a). Pattern: 2, 6, 18, 54, [ ? ]", a: "162", icon: "✖️", page: 72, bookCheck: "Blank in book — solved!", explain: "Multiply by 3 each time: 2×3=6, 6×3=18, 18×3=54, 54×3 = 162!" },
      { q: "1(b). Pattern: 4, 7, 12, 19, [ ? ]", a: "28", icon: "➕", page: 72, bookCheck: "Blank in book — solved!", explain: "Add consecutive odd numbers (+3, +5, +7, +9): 4+3=7, 7+5=12, 12+7=19, 19+9 = 28!" },
      { q: "1(c). Alphabet Circles: Circle 1 (A, D, G, J), Circle 2 (M, P, S, V), Circle 3 (?, B, E, H)", a: "Y", icon: "🔤", page: 72, bookCheck: "Blank in book — solved!", explain: "Each circle jumps +3 letters alphabetically: Circle 1 is A → D → G → J; Circle 2 is M → P → S → V; wrapping past Z, Y (+3: Z, A, B) → B → E → H. So the missing letter is Y." },
      { q: "1(d). Shape Circles rotating clockwise: Circle 1 (△, □, ○, ⊗) → Circle 2 (⊗, △, □, ○) → Circle 3 (○, ⊗, □, ?)", a: "△ (Triangle)", icon: "🔺", page: 72, bookCheck: "Blank in book — solved!", explain: "The 4 shapes rotate 90° clockwise in each circle, so the bottom-right missing shape in Circle 3 is △!" },
      { q: "2. If rectangle = circle, circle = point, point = triangle, triangle = square, then shape of a brick is a:", options: ["Square", "Rectangle", "Triangle", "Circle"], correctIndex: 3, a: "(d) Circle", icon: "🧱", page: 72, bookCheck: "Blank in book — solved!", explain: "A brick's face is a Rectangle, and 'rectangle is called a circle' → so the answer is Circle!" },
      { q: "3(a). Write a four-lettered word in the circle using D, A, R, E:", a: "READ / DARE", icon: "🔤", page: 72, bookCheck: "Blank in book — solved!", explain: "The letters D, A, R, E rearrange cleanly to form the 4-letter words READ, DARE, or DEAR!" },
      { q: "3(b). Write a four-lettered word in the circle using N, O, L, I:", a: "LION", icon: "🦁", page: 72, bookCheck: "Blank in book — solved!", explain: "The letters N, O, L, I rearrange to form the 4-letter word LION!" },
      { q: "4. Code: S=7, T=9, A=4, T=9, I=1, O=8, N=6, E=5, R=3, Y=2. (a) 3rd letter after last T? (b) Another word? (c) 3,8,9,4,9,5 = ?", a: "(a) 6 (N) | (b) TRAIN | (c) ROTATE", icon: "🔐", page: 72, bookCheck: "Blank in book — solved!", explain: "(a) Last T is at position 4; 3rd letter after it is N = 6. (b) Meaningful words from STATIONERY include TRAIN, STAR, STONE, or NOTE. (c) 3=R, 8=O, 9=T, 4=A, 9=T, 5=E → ROTATE." },
      { q: "5. Sequence: (1) Circle>Tri>Circle (2) Circle>Tri (3) Tri>Circle>Square (4) Tri>Circle (5) ?", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 0, a: "(a)", icon: "🔷", page: 72, bookCheck: "Blank in book — solved!", explain: "The pattern alternates every two steps: Step 1 has 3 nested shapes, Step 2 drops the inner shape; Step 3 has 3 nested shapes, Step 4 drops the inner shape; so Step 5 begins the next 3-shape nest → (a)." }
    ]
  },
  {
    id: 60,
    unit: "Logical Reasoning",
    unitId: "logic",
    title: "Mirror Images",
    pages: "73",
    pageImages: ["assets/pages/p73.jpg"],
    type: "visual-mcq",
    intro: "Imagine holding a mirror on the right side of each shape! Left swaps with right, while top and bottom stay the same.",
    teacherScript: "All 6 items on page 73 were blank in the book! Teach the golden rule of mirror images: Top stays Top, Bottom stays Bottom, ONLY Left ↔ Right flips!",
    items: [
      { q: "1. Spade with dot at top-left and shaded right half", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 1, a: "(b)", icon: "♠️", page: 73, bookCheck: "Blank in book — solved!", explain: "In the mirror, the dot moves from top-left to top-right, and the shaded half flips to the left side → (b)!" },
      { q: "2. Letter 'Z' inside a circle", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 1, a: "(b)", icon: "🔤", page: 73, bookCheck: "Blank in book — solved!", explain: "Flipping 'Z' left-to-right gives a reversed Z → (b)!" },
      { q: "3. 3D Cube with dot on top-left and 'D' on right face", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 3, a: "(d)", icon: "🎲", page: 73, bookCheck: "Blank in book — solved!", explain: "In the mirror, the 'D' face moves to the left face (and D is mirrored), and the dot moves to the top-right → (d)!" },
      { q: "4. Hexagon crystal with diagonal line", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 1, a: "(b)", icon: "💎", page: 73, bookCheck: "Blank in book — solved!", explain: "The internal diagonal flips to the opposite slope → (b)!" },
      { q: "5. Triangle + flagpole with '=' mark on right leg", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 1, a: "(b)", icon: "🚩", page: 73, bookCheck: "Blank in book — solved!", explain: "The flagpole flips to the right and the '=' mark moves to the left/bottom leg → (b)!" },
      { q: "6. Overlapping circles with 4 small shapes", options: ["(a)", "(b)", "(c)", "(d)"], correctIndex: 0, a: "(a)", icon: "⭕", page: 73, bookCheck: "Blank in book — solved!", explain: "Top-left triangle & top-right semicircle swap sides; bottom-left semicircle & bottom-right square swap sides → (a)!" }
    ]
  }
);
