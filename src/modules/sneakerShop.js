import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'sneaker-shop';
const name = 'Sneaker Shop';
const icon = '👟';
const description = 'Money math, decimals & discounts';

const lessons = [
  {
    title: 'Adding Money',
    body: 'Money uses decimals! The number before the decimal point is dollars, and the two digits after are cents. Adding money is just like adding decimals — line up the decimal points.',
    example: '$24.99 + $15.50 = $40.49. Line up the decimals and add!',
  },
  {
    title: 'Making Change',
    body: 'Subtraction tells us how much change we get. If you pay $50 for something that costs $34.75, your change is $50.00 - $34.75 = $15.25.',
    example: 'Pay $20 for a $12.49 item: $20.00 - $12.49 = $7.51 change.',
  },
  {
    title: 'Discounts (Percent Off)',
    body: 'A 20% discount means you save 20 out of every 100 dollars. To find the discount: multiply the price by the percentage (as a decimal). Then subtract from the original price.',
    example: '$80 shoes at 25% off: Discount = $80 × 0.25 = $20. Sale price = $80 - $20 = $60.',
  },
  {
    title: 'Multiplying for Totals',
    body: 'If tickets cost $45.00 each and you\'re buying 4, multiply: $45.00 × 4 = $180.00. When multiplying money, multiply as normal, then put the decimal point in the answer.',
    example: '3 jerseys at $74.99 each: $74.99 × 3 = $224.97',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Simple addition
  generators.push(() => {
    const p = getRandomPlayer();
    const a = randInt(1500, 9999) / 100;
    const b = randInt(500, 5999) / 100;
    const correct = Math.round((a + b) * 100) / 100;
    const d = generateDistractors(correct, 3, { type: 'dec2', min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
    return {
      question: `Samuel buys a ${p.name} jersey for $${a.toFixed(2)} and shorts for $${b.toFixed(2)}. What's the total?`,
      hint: `Add: $${a.toFixed(2)} + $${b.toFixed(2)}`,
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Making change
  generators.push(() => {
    const p = getRandomPlayer();
    const paid = [20, 50, 100][randInt(0, 2)];
    const cost = randInt(500, paid * 100 - 100) / 100;
    const correct = Math.round((paid - cost) * 100) / 100;
    const d = generateDistractors(correct, 3, { type: 'dec2', min: 0.01 });
    const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
    return {
      question: `A ${p.name} t-shirt costs $${cost.toFixed(2)}. Samuel pays with a $${paid} bill. How much change?`,
      hint: `$${paid}.00 - $${cost.toFixed(2)} = ?`,
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Multiplication (buying multiple items)
  generators.push(() => {
    const p = getRandomPlayer();
    const price = randInt(10, 60);
    const qty = randInt(2, 5);
    const correct = price * qty;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v}.00`);
    return {
      question: `Arena tickets cost $${price} each. How much for Samuel and ${qty - 1} friends (${qty} tickets total)?`,
      hint: `$${price} × ${qty} = ?`,
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  if (difficulty >= 2) {
    // Simple percentage discount
    generators.push(() => {
      const p = getRandomPlayer();
      const original = [80, 100, 120, 150, 200][randInt(0, 4)];
      const pctOff = [10, 20, 25, 50][randInt(0, 3)];
      const discount = original * pctOff / 100;
      const correct = original - discount;
      const d = generateDistractors(correct, 3, { min: 10 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
      return {
        question: `${p.name}'s signature shoes cost $${original}. They're ${pctOff}% off. What's the sale price?`,
        hint: `Discount = $${original} × ${pctOff/100} = $${discount}. Sale = $${original} - $${discount}`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Compare prices
    generators.push(() => {
      const p = getRandomPlayer();
      const priceA = randInt(3000, 9999) / 100;
      const priceB = randInt(3000, 9999) / 100;
      const diff = Math.abs(Math.round((priceA - priceB) * 100) / 100);
      const correct = diff;
      const d = generateDistractors(correct, 3, { type: 'dec2', min: 0.5 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
      return {
        question: `Store A sells a basketball for $${priceA.toFixed(2)}. Store B sells it for $${priceB.toFixed(2)}. What's the price difference?`,
        hint: `Subtract the smaller from the larger price`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  if (difficulty >= 3) {
    // Multi-item with decimals
    generators.push(() => {
      const p = getRandomPlayer();
      const item1 = randInt(2000, 8000) / 100;
      const item2 = randInt(1000, 4000) / 100;
      const item3 = randInt(500, 2000) / 100;
      const correct = Math.round((item1 + item2 + item3) * 100) / 100;
      const d = generateDistractors(correct, 3, { type: 'dec2', min: 20 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
      return {
        question: `Samuel buys shoes ($${item1.toFixed(2)}), a ${p.name} jersey ($${item2.toFixed(2)}), and a headband ($${item3.toFixed(2)}). Total?`,
        hint: `Add all three prices together. Line up the decimal points!`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Budget problem
    generators.push(() => {
      const budget = [50, 75, 100][randInt(0, 2)];
      const spent = randInt(budget * 30, budget * 80) / 100;
      const correct = Math.round((budget - spent) * 100) / 100;
      const d = generateDistractors(correct, 3, { type: 'dec2', min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => `$${v.toFixed(2)}`);
      return {
        question: `Samuel has $${budget} to spend at the arena shop. He spent $${spent.toFixed(2)} so far. How much is left?`,
        hint: `$${budget}.00 - $${spent.toFixed(2)} = ?`,
        choices,
        correctIndex,
        playerFact: 'The most expensive NBA game ticket ever sold was over $100,000 for a Finals game!',
      };
    });
  }

  const problems = [];
  for (let i = 0; i < 10; i++) {
    problems.push(generators[i % generators.length]());
  }
  return problems;
}

export default { id, name, icon, description, lessons, generateProblems };
