import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'shooting-stats';
const name = 'Shooting Stats';
const icon = '🎯';
const description = 'Fractions, decimals & percentages';

const lessons = [
  {
    title: 'Shooting Percentage',
    body: 'When a player shoots, we track how many shots they make out of how many they attempt. This gives us a fraction! To convert to a percentage, divide makes by attempts and multiply by 100.',
    example: 'If Steph Curry makes 8 out of 20 shots: 8 ÷ 20 = 0.40 = 40%',
  },
  {
    title: 'Free Throw Percentage',
    body: 'Free throws are worth 1 point and are shot from 15 feet away. The best free throw shooters make over 90% of their attempts!',
    example: 'LeBron makes 7 out of 10 free throws: 7/10 = 70%',
  },
  {
    title: 'Fractions to Decimals',
    body: 'To turn a shooting fraction into a decimal, divide the top number (makes) by the bottom number (attempts). To go from decimal to percentage, multiply by 100.',
    example: '3 out of 4 = 3/4 = 0.75 = 75%',
  },
  {
    title: 'Comparing Shooting Nights',
    body: 'To compare two players\' shooting, convert both fractions to the same form (decimals or percentages). The higher number means the better shooting night!',
    example: 'Player A: 6/15 = 40%. Player B: 5/10 = 50%. Player B had the better night!',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Simple fraction to percentage
  generators.push(() => {
    const p = getRandomPlayer();
    const attempts = [10, 20, 25, 50][randInt(0, 3)];
    const makes = randInt(Math.floor(attempts * 0.3), Math.floor(attempts * 0.9));
    const correct = Math.round((makes / attempts) * 100);
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} made ${makes} out of ${attempts} free throws. What is the free throw percentage?`,
      hint: `Divide ${makes} by ${attempts}, then multiply by 100`,
      choices: choices.map(c => `${c}%`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Percentage to makes
  generators.push(() => {
    const p = getRandomPlayer();
    const attempts = [20, 40, 50, 60][randInt(0, 3)];
    const pct = [25, 30, 35, 40, 50, 60, 75, 80][randInt(0, 7)];
    const correct = (pct / 100) * attempts;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} shoots ${pct}% from three-point range. Out of ${attempts} attempts, how many did they make?`,
      hint: `Multiply ${attempts} by ${pct}/100`,
      choices: choices.map(c => `${c} shots`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Fraction to decimal
  generators.push(() => {
    const p = getRandomPlayer();
    const pairs = [[3, 4], [7, 10], [4, 5], [1, 2], [2, 5], [3, 5], [9, 10]];
    const [num, den] = pairs[randInt(0, pairs.length - 1)];
    const correct = (num / den).toFixed(2);
    const d = [(num / den + 0.15).toFixed(2), (num / den - 0.12).toFixed(2), ((num + 1) / den).toFixed(2)];
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} made ${num} out of ${den} shots. What is this as a decimal?`,
      hint: `Divide ${num} by ${den}`,
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  if (difficulty >= 2) {
    // Comparing two players
    generators.push(() => {
      const [p1, p2] = [getRandomPlayer(), getRandomPlayer()];
      const name2 = p1.name === p2.name ? 'Kevin Durant' : p2.name;
      const m1 = randInt(5, 12);
      const a1 = randInt(m1 + 2, 25);
      const m2 = randInt(5, 12);
      const a2 = randInt(m2 + 2, 25);
      const pct1 = Math.round((m1 / a1) * 100);
      const pct2 = Math.round((m2 / a2) * 100);
      const winner = pct1 > pct2 ? p1.name : pct2 > pct1 ? name2 : 'They tied';
      const { choices, correctIndex } = shuffleChoices(winner, [
        pct1 > pct2 ? name2 : p1.name,
        'They tied',
        'Cannot tell',
      ].filter(c => c !== winner).slice(0, 3));
      return {
        question: `${p1.name} went ${m1} for ${a1} (${pct1}%). ${name2} went ${m2} for ${a2} (${pct2}%). Who had the better shooting night?`,
        hint: 'Compare the two percentages — the higher one wins!',
        choices,
        correctIndex,
        playerFact: p1.fact,
      };
    });

    // Finding attempts from makes and percentage
    generators.push(() => {
      const p = getRandomPlayer();
      const attempts = [10, 15, 20, 25][randInt(0, 3)];
      const makes = randInt(3, attempts - 2);
      const correct = attempts;
      const d = generateDistractors(correct, 3, { min: makes + 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      const pct = Math.round((makes / attempts) * 100);
      return {
        question: `${p.name} made ${makes} shots at a ${pct}% shooting rate. How many shots did they attempt?`,
        hint: `If ${pct}% of attempts = ${makes}, then attempts = ${makes} ÷ (${pct}/100)`,
        choices: choices.map(c => `${c} shots`),
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  if (difficulty >= 3) {
    generators.push(() => {
      const p = getRandomPlayer();
      const ft = randInt(5, 9);
      const fta = 10;
      const fg = randInt(6, 15);
      const fga = 20;
      const totalMakes = ft + fg;
      const totalAttempts = fta + fga;
      const correct = Math.round((totalMakes / totalAttempts) * 100);
      const d = generateDistractors(correct, 3, { min: 10 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} made ${ft}/${fta} free throws and ${fg}/${fga} field goals. What was their overall shooting percentage?`,
        hint: `Add all makes (${ft}+${fg}=${totalMakes}) and all attempts (${fta}+${fga}=${totalAttempts}), then divide`,
        choices: choices.map(c => `${c}%`),
        correctIndex,
        playerFact: p.fact,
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
