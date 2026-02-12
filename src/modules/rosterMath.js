import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'roster-math';
const name = 'Roster Math';
const icon = '👥';
const description = 'Multiplication, division & averages';

const lessons = [
  {
    title: 'NBA Rosters',
    body: 'Each NBA team has 15 players on its roster. There are 30 teams in the NBA. 5 players from each team are on the court at the same time during a game.',
    example: 'Total NBA players = 30 teams × 15 players = 450 players!',
  },
  {
    title: 'Dividing Minutes',
    body: 'Each NBA game has 4 quarters of 12 minutes each, so 48 minutes total. Coaches have to decide how to split those minutes between players. Division helps figure out how many minutes each player gets!',
    example: 'If a coach splits 48 minutes among 8 players equally: 48 ÷ 8 = 6 minutes each.',
  },
  {
    title: 'Scoring Averages',
    body: 'To find a player\'s scoring average, add up all their points and divide by the number of games. This is called the mean.',
    example: 'Giannis scores 30, 28, 34, 26, 32 over 5 games. Average = (30+28+34+26+32) ÷ 5 = 150 ÷ 5 = 30 PPG!',
  },
  {
    title: 'Remainders in Basketball',
    body: 'Sometimes division doesn\'t come out even! If 50 basketballs need to be shared among 8 racks, each rack gets 6 balls with 2 left over. We write this as 50 ÷ 8 = 6 R2.',
    example: '50 ÷ 8 = 6 remainder 2. So 6 balls per rack, with 2 extra.',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Basic multiplication
  generators.push(() => {
    const teams = randInt(5, 30);
    const players = randInt(12, 15);
    const correct = teams * players;
    const d = generateDistractors(correct, 3);
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `A basketball league has ${teams} teams with ${players} players each. How many players are in the league?`,
      hint: `Multiply: ${teams} × ${players}`,
      choices,
      correctIndex,
      playerFact: 'The NBA has had 30 teams since 2004 when the Charlotte Bobcats joined!',
    };
  });

  // Division — splitting minutes
  generators.push(() => {
    const p = getRandomPlayer();
    const totalMin = [48, 96, 120, 240][randInt(0, 3)];
    const numPlayers = [4, 6, 8, 10, 12][randInt(0, 4)];
    const correct = totalMin / numPlayers;
    if (!Number.isInteger(correct)) return generators[0]();
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `Coach splits ${totalMin} minutes of play time equally among ${numPlayers} players. How many minutes does each player get?`,
      hint: `Divide: ${totalMin} ÷ ${numPlayers}`,
      choices: choices.map(c => `${c} minutes`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Scoring per quarter
  generators.push(() => {
    const p = getRandomPlayer();
    const total = randInt(20, 48);
    const quarters = 4;
    const avg = total / quarters;
    const correct = total;
    const d = generateDistractors(correct, 3);
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} averaged ${avg} points per quarter over ${quarters} quarters. What was the total?`,
      hint: `Multiply: ${avg} × ${quarters}`,
      choices: choices.map(c => `${c} points`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  if (difficulty >= 2) {
    // Multi-step multiplication
    generators.push(() => {
      const p = getRandomPlayer();
      const ppg = randInt(15, 35);
      const games = randInt(5, 12);
      const correct = ppg * games;
      const d = generateDistractors(correct, 3);
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} averages ${ppg} points per game. How many total points in ${games} games?`,
        hint: `Multiply: ${ppg} × ${games}`,
        choices: choices.map(c => `${c} points`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Division with averages
    generators.push(() => {
      const p = getRandomPlayer();
      const games = [5, 6, 8, 10][randInt(0, 3)];
      const avg = randInt(15, 35);
      const total = avg * games;
      const correct = avg;
      const d = generateDistractors(correct, 3, { min: 5 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} scored ${total} total points in ${games} games. What was the average per game?`,
        hint: `Divide: ${total} ÷ ${games}`,
        choices: choices.map(c => `${c} PPG`),
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  if (difficulty >= 3) {
    // Remainder problems
    generators.push(() => {
      const total = randInt(30, 100);
      const groups = randInt(6, 12);
      const quotient = Math.floor(total / groups);
      const remainder = total % groups;
      const correct = remainder;
      const d = generateDistractors(correct, 3, { min: 0 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${total} basketballs need to be split equally into ${groups} racks. Each rack gets ${quotient} balls. How many are left over?`,
        hint: `${groups} × ${quotient} = ${groups * quotient}. Subtract from ${total}.`,
        choices: choices.map(c => `${c} balls`),
        correctIndex,
        playerFact: 'NBA games use multiple basketballs — they rotate them throughout the game!',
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
