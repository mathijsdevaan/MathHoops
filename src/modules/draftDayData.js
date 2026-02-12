import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer, getRandomPlayers } from '../utils/nbaPlayers';

const id = 'draft-day-data';
const name = 'Draft Day Data';
const icon = '📊';
const description = 'Graphs, tables, mean, median & mode';

const lessons = [
  {
    title: 'The Mean (Average)',
    body: 'The mean is what we usually call the "average." Add up all the numbers and divide by how many there are. NBA announcers use averages all the time — "He averages 28 points per game!"',
    example: 'Scores: 20, 30, 25. Mean = (20 + 30 + 25) ÷ 3 = 75 ÷ 3 = 25',
  },
  {
    title: 'The Median',
    body: 'The median is the middle number when you put all values in order. If there\'s an even number of values, average the two middle ones. This is useful when one crazy game (like 60 points) would throw off the mean.',
    example: 'Scores: 18, 22, 30, 35, 40. The median (middle value) is 30.',
  },
  {
    title: 'The Mode',
    body: 'The mode is the number that appears most often. A player might score 25 points many times in a season — that would be their mode!',
    example: 'Scores: 20, 25, 25, 28, 30. The mode is 25 (it appears twice).',
  },
  {
    title: 'Reading Data',
    body: 'NBA stats are shown in tables and charts. A bar chart might show each player\'s rebounds. A line chart might show a team\'s wins over the season. Learning to read data makes you a better basketball analyst!',
    example: 'If a bar for Player A reaches 12 and Player B reaches 8, Player A had 4 more rebounds.',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Calculate mean
  generators.push(() => {
    const p = getRandomPlayer();
    const count = [4, 5][randInt(0, 1)];
    const scores = Array.from({ length: count }, () => randInt(15, 40));
    const sum = scores.reduce((a, b) => a + b, 0);
    // Make sure it divides evenly
    const adjustment = sum % count;
    scores[0] += (count - adjustment) % count;
    const newSum = scores.reduce((a, b) => a + b, 0);
    const correct = newSum / count;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name}'s points over ${count} games: ${scores.join(', ')}. What is the mean (average)?`,
      hint: `Add all scores (${newSum}) and divide by ${count}`,
      choices: choices.map(c => `${c} PPG`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Find median
  generators.push(() => {
    const p = getRandomPlayer();
    const scores = Array.from({ length: 5 }, () => randInt(10, 45));
    const sorted = [...scores].sort((a, b) => a - b);
    const correct = sorted[2];
    const d = generateDistractors(correct, 3, { min: 5 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name}'s rebounds this week: ${scores.join(', ')}. What is the median?`,
      hint: `Put them in order: ${sorted.join(', ')}. The middle value is the median.`,
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Find mode
  generators.push(() => {
    const p = getRandomPlayer();
    const mode = randInt(20, 35);
    const scores = [mode, mode, randInt(15, 40), randInt(15, 40), randInt(15, 40)];
    // Make sure no other value appears twice
    for (let i = 2; i < scores.length; i++) {
      if (scores[i] === mode) scores[i] = mode + randInt(1, 5);
    }
    const shuffled = [...scores].sort(() => Math.random() - 0.5);
    const correct = mode;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name}'s points this week: ${shuffled.join(', ')}. What is the mode?`,
      hint: 'The mode is the number that appears most often.',
      choices,
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Sum from data
  generators.push(() => {
    const players = getRandomPlayers(3);
    const vals = players.map(() => randInt(5, 20));
    const correct = vals.reduce((a, b) => a + b, 0);
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    const dataStr = players.map((p, i) => `${p.name}: ${vals[i]}`).join(', ');
    return {
      question: `Rebounds tonight — ${dataStr}. What is the total?`,
      hint: 'Add all the values together.',
      choices: choices.map(c => `${c} rebounds`),
      correctIndex,
      playerFact: players[0].fact,
    };
  });

  if (difficulty >= 2) {
    // Range
    generators.push(() => {
      const p = getRandomPlayer();
      const scores = Array.from({ length: 5 }, () => randInt(10, 45));
      const min = Math.min(...scores);
      const max = Math.max(...scores);
      const correct = max - min;
      const d = generateDistractors(correct, 3, { min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name}'s scoring this week: ${scores.join(', ')}. What is the range?`,
        hint: `Range = highest - lowest = ${max} - ${min}`,
        choices,
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Comparing means
    generators.push(() => {
      const [p1, p2] = getRandomPlayers(2);
      const s1 = Array.from({ length: 4 }, () => randInt(15, 35));
      const s2 = Array.from({ length: 4 }, () => randInt(15, 35));
      const m1 = Math.round(s1.reduce((a, b) => a + b, 0) / 4);
      const m2 = Math.round(s2.reduce((a, b) => a + b, 0) / 4);
      const diff = Math.abs(m1 - m2);
      const correct = diff;
      const d = generateDistractors(correct, 3, { min: 0 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p1.name} averaged ~${m1} PPG and ${p2.name} averaged ~${m2} PPG. What is the difference in their averages?`,
        hint: `Subtract: |${m1} - ${m2}|`,
        choices: choices.map(c => `${c} points`),
        correctIndex,
        playerFact: p1.fact,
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
