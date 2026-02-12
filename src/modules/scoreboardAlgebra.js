import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'scoreboard-algebra';
const name = 'Scoreboard Algebra';
const icon = '🧮';
const description = 'Solving equations & finding unknowns';

const lessons = [
  {
    title: 'What is a Variable?',
    body: 'In algebra, we use letters like x to stand for numbers we don\'t know yet. If a team scored x points each quarter and the final score was 100 in 4 quarters, then 4 × x = 100, so x = 25!',
    example: '4 × x = 100 → x = 100 ÷ 4 → x = 25 points per quarter.',
  },
  {
    title: 'One-Step Equations',
    body: 'To solve for x, do the opposite operation. If x + 15 = 40, subtract 15 from both sides: x = 25. If x × 3 = 27, divide both sides by 3: x = 9.',
    example: 'LeBron scored x + 8 = 35 points. x = 35 - 8 = 27 in the first half!',
  },
  {
    title: 'Two Players, One Equation',
    body: 'Sometimes two players\' scores are related. If Player A scored 10 more than Player B, and together they scored 50, we can write: x + (x + 10) = 50, so 2x + 10 = 50, meaning 2x = 40, x = 20.',
    example: 'Player B scored 20, Player A scored 30. Check: 20 + 30 = 50!',
  },
  {
    title: 'Balancing the Scoreboard',
    body: 'Think of an equation like a balanced scale. Whatever you do to one side, you must do to the other. This keeps it balanced — just like a tied game!',
    example: '2x + 6 = 20 → 2x = 14 → x = 7',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // One-step: x + a = b
  generators.push(() => {
    const p = getRandomPlayer();
    const x = randInt(10, 35);
    const a = randInt(5, 20);
    const b = x + a;
    const correct = x;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} scored some points in the first half, then ${a} in the second half for a total of ${b}. How many first-half points?`,
      hint: `x + ${a} = ${b}, so x = ${b} - ${a}`,
      choices: choices.map(c => `${c} points`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // One-step: a × x = b
  generators.push(() => {
    const p = getRandomPlayer();
    const x = randInt(5, 30);
    const a = randInt(2, 5);
    const b = a * x;
    const correct = x;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} scored the same number of points in each of ${a} quarters. The total was ${b}. How many points per quarter?`,
      hint: `${a} × x = ${b}, so x = ${b} ÷ ${a}`,
      choices: choices.map(c => `${c} points`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // One-step: x - a = b
  generators.push(() => {
    const p = getRandomPlayer();
    const x = randInt(20, 50);
    const a = randInt(5, 15);
    const b = x - a;
    const correct = x;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name}'s team scored x points. After losing ${a} to turnovers, they effectively had ${b}. What was x?`,
      hint: `x - ${a} = ${b}, so x = ${b} + ${a}`,
      choices: choices.map(c => `${c} points`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  if (difficulty >= 2) {
    // Two-step: ax + b = c
    generators.push(() => {
      const p = getRandomPlayer();
      const x = randInt(5, 20);
      const a = randInt(2, 4);
      const b = randInt(3, 15);
      const c = a * x + b;
      const correct = x;
      const d = generateDistractors(correct, 3, { min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} made ${a} three-pointers worth x points each, plus ${b} free throws, for ${c} total points. What is x?`,
        hint: `${a}x + ${b} = ${c}. First subtract ${b}: ${a}x = ${c - b}. Then divide by ${a}.`,
        choices: choices.map(c => `${c} points`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Two players: x + (x + d) = total
    generators.push(() => {
      const p = getRandomPlayer();
      const x = randInt(10, 25);
      const diff = randInt(4, 16);
      const total = x + (x + diff);
      const correct = x;
      const d = generateDistractors(correct, 3, { min: 5 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} scored ${diff} more points than a teammate. Together they scored ${total}. How many did the teammate score?`,
        hint: `x + (x + ${diff}) = ${total}. So 2x + ${diff} = ${total}. Solve for x.`,
        choices: choices.map(c => `${c} points`),
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  if (difficulty >= 3) {
    // Score difference equation
    generators.push(() => {
      const winScore = randInt(95, 120);
      const margin = randInt(5, 20);
      const loseScore = winScore - margin;
      const correct = loseScore;
      const d = generateDistractors(correct, 3, { min: 70 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `The Celtics won by ${margin} points with a score of ${winScore}. What was the losing team's score?`,
        hint: `Winner - Loser = ${margin}. So Loser = ${winScore} - ${margin}`,
        choices: choices.map(c => `${c} points`),
        correctIndex,
        playerFact: 'The largest margin of victory in NBA history was 73 points!',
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
