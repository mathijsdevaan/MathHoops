import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'playoff-brackets';
const name = 'Playoff Brackets';
const icon = '🏆';
const description = 'Patterns, logic & order of operations';

const lessons = [
  {
    title: 'Playoff Elimination',
    body: 'In the NBA playoffs, 16 teams compete. After each round, half the teams are eliminated. 16 → 8 → 4 → 2 → 1 champion! That\'s 4 rounds. This is a pattern of dividing by 2.',
    example: '16 teams ÷ 2 = 8 after Round 1. 8 ÷ 2 = 4 after Round 2. And so on!',
  },
  {
    title: 'Order of Operations',
    body: 'Math has rules about which operations to do first: Parentheses first, then Multiplication/Division (left to right), then Addition/Subtraction (left to right). Remember: PEMDAS!',
    example: '(3 + 5) × 2 - 4 = 8 × 2 - 4 = 16 - 4 = 12',
  },
  {
    title: 'Number Patterns',
    body: 'Patterns show up everywhere in basketball. A team might score 20, 24, 28, 32 in four games — that\'s going up by 4 each time! Recognizing patterns helps predict what comes next.',
    example: 'Pattern: 20, 24, 28, 32, ? The rule is +4, so next is 36.',
  },
  {
    title: 'Logic Puzzles',
    body: 'Best-of-7 series means the first team to win 4 games wins the series. If a team is up 3-2, they need 1 more win while their opponent needs 2. Logic helps us figure out what needs to happen!',
    example: 'If a team is up 3-1, they need 1 win to close it out. The other team needs to win 3 in a row!',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Halving pattern
  generators.push(() => {
    const start = [16, 32, 64][randInt(0, 2)];
    let rounds = 0;
    let n = start;
    while (n > 1) { n /= 2; rounds++; }
    const correct = rounds;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${start} teams enter a tournament. Each round, half are eliminated. How many rounds until there's a champion?`,
      hint: `Keep dividing by 2: ${start} → ${start/2} → ${start/4}... Count the steps.`,
      choices: choices.map(c => `${c} rounds`),
      correctIndex,
      playerFact: 'The NBA playoffs have had 16 teams since 1984!',
    };
  });

  // Simple order of operations
  generators.push(() => {
    const a = randInt(2, 8);
    const b = randInt(2, 8);
    const c = randInt(1, 5);
    const correct = a + b * c;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    const p = getRandomPlayer();
    return {
      question: `Evaluate: ${a} + ${b} × ${c}. That's how many points ${p.name} scored in the 4th quarter!`,
      hint: 'Multiply first, then add! (PEMDAS)',
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Number pattern — find next
  generators.push(() => {
    const start = randInt(10, 25);
    const step = randInt(3, 7);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const correct = start + step * 4;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `A team's scoring pattern: ${seq.join(', ')}, ?. What comes next?`,
      hint: `The pattern increases by ${step} each time.`,
      choices,
      correctIndex,
      playerFact: 'The highest-scoring NBA game ever was 186-184 between the Pistons and Nuggets in 1983!',
    };
  });

  // Wins needed
  generators.push(() => {
    const wins = randInt(1, 3);
    const losses = randInt(0, 3);
    const needed = 4 - wins;
    const correct = needed;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `In a best-of-7 series, the Celtics lead ${wins}-${losses}. How many more wins do they need to win the series?`,
      hint: `They need 4 total wins. They have ${wins}. So they need 4 - ${wins}.`,
      choices: choices.map(c => `${c} wins`),
      correctIndex,
      playerFact: 'The first team to win 4 games wins a best-of-7 playoff series!',
    };
  });

  if (difficulty >= 2) {
    // Order of operations with parentheses
    generators.push(() => {
      const a = randInt(2, 8);
      const b = randInt(1, 6);
      const c = randInt(2, 5);
      const d_val = randInt(1, 10);
      const correct = (a + b) * c - d_val;
      const d = generateDistractors(correct, 3, { min: 0 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      const p = getRandomPlayer();
      return {
        question: `Evaluate: (${a} + ${b}) × ${c} - ${d_val}`,
        hint: `Parentheses first: (${a}+${b})=${a+b}. Then multiply: ${a+b}×${c}=${(a+b)*c}. Then subtract ${d_val}.`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Decreasing pattern
    generators.push(() => {
      const start = randInt(40, 60);
      const step = randInt(3, 8);
      const seq = [start, start - step, start - step * 2, start - step * 3];
      const correct = start - step * 4;
      const d = generateDistractors(correct, 3, { min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `Minutes played each game: ${seq.join(', ')}, ?. What comes next?`,
        hint: `The pattern decreases by ${step} each time.`,
        choices,
        correctIndex,
        playerFact: 'Some star players play over 40 minutes per game in the playoffs!',
      };
    });
  }

  if (difficulty >= 3) {
    // Complex order of operations
    generators.push(() => {
      const a = randInt(2, 6);
      const b = randInt(2, 6);
      const c = randInt(2, 4);
      const d_val = randInt(1, 5);
      const e = randInt(1, 4);
      const correct = a * b + c * (d_val - e);
      const distractors = generateDistractors(correct, 3, { min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, distractors);
      const p = getRandomPlayer();
      return {
        question: `Evaluate: ${a} × ${b} + ${c} × (${d_val} - ${e})`,
        hint: `Parentheses: (${d_val}-${e})=${d_val-e}. Then multiply: ${a}×${b}=${a*b} and ${c}×${d_val-e}=${c*(d_val-e)}. Then add.`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Total games in a playoff round
    generators.push(() => {
      const series = randInt(4, 8);
      const gamesEach = 7;
      const maxGames = series * gamesEach;
      const correct = maxGames;
      const d = generateDistractors(correct, 3, { min: 10 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `A playoff round has ${series} best-of-7 series. What is the maximum total games that could be played?`,
        hint: `${series} series × ${gamesEach} games max each = ?`,
        choices: choices.map(c => `${c} games`),
        correctIndex,
        playerFact: 'The NBA playoffs can last up to 2 months from start to finish!',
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
