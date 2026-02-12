import { generateDistractors, shuffleChoices, randInt, pick } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'court-geometry';
const name = 'Court Geometry';
const icon = '📐';
const description = 'Area, perimeter & shapes of the basketball court';

const lessons = [
  {
    title: 'The Basketball Court',
    body: 'An NBA basketball court is a rectangle that is 94 feet long and 50 feet wide. The area of a rectangle is length times width. The perimeter is the distance all the way around.',
    example: 'Area = 94 × 50 = 4,700 square feet. Perimeter = 2 × (94 + 50) = 288 feet.',
  },
  {
    title: 'The Paint (Key)',
    body: 'The painted area under the basket is called "the paint" or "the key." In the NBA, it\'s a rectangle that is 16 feet wide and 19 feet long. Players can only stand in the paint for 3 seconds!',
    example: 'Area of the paint = 16 × 19 = 304 square feet.',
  },
  {
    title: 'The Backboard',
    body: 'The backboard is 6 feet wide and 3.5 feet tall. The rim is a circle with a diameter of 18 inches (1.5 feet). The area of a circle is π × r², where r is the radius.',
    example: 'Backboard area = 6 × 3.5 = 21 square feet. Rim area = π × 0.75² ≈ 1.77 square feet.',
  },
  {
    title: 'The Three-Point Arc',
    body: 'The three-point line is a big arc (part of a circle) that is 23.75 feet from the basket at the top. The free throw line is 15 feet from the basket. These distances help us practice with circles and semicircles!',
    example: 'Area of a semicircle with radius 23.75 ft = ½ × π × 23.75² ≈ 886 square feet.',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  if (difficulty >= 1) {
    // Rectangle area problems
    generators.push(() => {
      const p = getRandomPlayer();
      const l = randInt(10, 50);
      const w = randInt(8, 30);
      const correct = l * w;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name}'s practice court is ${l} feet long and ${w} feet wide. What is the area?`,
        hint: 'Area = length × width',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Perimeter problems
    generators.push(() => {
      const p = getRandomPlayer();
      const l = randInt(20, 94);
      const w = randInt(10, 50);
      const correct = 2 * (l + w);
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `A practice court is ${l} ft long and ${w} ft wide. ${p.name} runs around the entire edge. What distance does he cover?`,
        hint: 'Perimeter = 2 × (length + width)',
        choices: choices.map(c => `${c} ft`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Standard court area
    generators.push(() => {
      const correct = 94 * 50;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: 'An NBA court is 94 feet long and 50 feet wide. What is its area?',
        hint: 'Multiply length times width',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: 'The NBA court has been 94 feet long since 1961!',
      };
    });

    // Paint area
    generators.push(() => {
      const correct = 16 * 19;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: 'The paint is 16 feet wide and 19 feet long. What is the area of the paint?',
        hint: 'Area = width × length',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: 'Players get a violation if they stand in the paint for more than 3 seconds!',
      };
    });
  }

  if (difficulty >= 2) {
    // Compound area
    generators.push(() => {
      const p = getRandomPlayer();
      const l1 = randInt(10, 30);
      const w1 = randInt(8, 20);
      const l2 = randInt(5, 15);
      const w2 = randInt(4, 10);
      const correct = l1 * w1 + l2 * w2;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name}'s training area has two zones: one is ${l1}×${w1} ft and another is ${l2}×${w2} ft. What is the total area?`,
        hint: 'Find each area separately and add them together',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Backboard area
    generators.push(() => {
      const correct = 21;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: 'The NBA backboard is 6 feet wide and 3.5 feet tall. What is its area?',
        hint: 'Area = width × height. Remember 6 × 3.5 = 6 × 3 + 6 × 0.5',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: 'Backboards used to be made of wood before they switched to tempered glass!',
      };
    });
  }

  if (difficulty >= 3) {
    // Circle area (rim)
    generators.push(() => {
      const correct = 1.77;
      const d = [1.23, 2.25, 0.88];
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: 'The rim has a diameter of 18 inches (1.5 ft). What is the area of the circle? Use π ≈ 3.14.',
        hint: 'Area = π × r². The radius is half the diameter = 0.75 ft.',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: 'The rim is exactly 10 feet above the court floor!',
      };
    });

    // Semicircle area
    generators.push(() => {
      const p = getRandomPlayer();
      const r = randInt(10, 24);
      const correct = Math.round(0.5 * 3.14 * r * r);
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name}'s shooting range is a semicircle with radius ${r} feet. What is the area? Use π ≈ 3.14.`,
        hint: 'Semicircle area = ½ × π × r²',
        choices: choices.map(c => `${c} sq ft`),
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  // Generate 10 problems by cycling through generators
  const problems = [];
  for (let i = 0; i < 10; i++) {
    const gen = generators[i % generators.length];
    problems.push(gen());
  }
  return problems;
}

export default { id, name, icon, description, lessons, generateProblems };
