import { generateDistractors, shuffleChoices, randInt } from '../engine/problemGenerator';
import { getRandomPlayer } from '../utils/nbaPlayers';

const id = 'clock-management';
const name = 'Clock Management';
const icon = '⏱️';
const description = 'Time, elapsed time & decimals';

const lessons = [
  {
    title: 'The Game Clock',
    body: 'An NBA game has 4 quarters of 12 minutes each. That\'s 48 minutes of game time! But with timeouts, halftime, and stoppages, a real NBA game takes about 2 to 2.5 hours to watch.',
    example: '4 quarters × 12 minutes = 48 minutes of game time.',
  },
  {
    title: 'The Shot Clock',
    body: 'Teams have 24 seconds to take a shot once they get the ball. If time runs out, they lose the ball! After an offensive rebound, the shot clock resets to 14 seconds.',
    example: 'If 16.5 seconds have passed, the shot clock shows 24 - 16.5 = 7.5 seconds left.',
  },
  {
    title: 'Elapsed Time',
    body: 'Elapsed time means how much time has passed between two points. If halftime starts at 8:15 PM and lasts 20 minutes, the third quarter starts at 8:35 PM.',
    example: '8:15 PM + 20 minutes = 8:35 PM. We add the minutes to the starting time.',
  },
  {
    title: 'Decimals on the Clock',
    body: 'The game clock shows tenths of a second in the last minute: 0:45.3 means 45.3 seconds. Subtracting and adding decimals is just like whole numbers — line up the decimal points!',
    example: '24.0 - 16.7 = 7.3 seconds left on the shot clock.',
  },
];

function generateProblems(difficulty) {
  const generators = [];

  // Total game time
  generators.push(() => {
    const quarters = randInt(2, 6);
    const minPerQ = randInt(8, 15);
    const correct = quarters * minPerQ;
    const d = generateDistractors(correct, 3, { min: 10 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `A basketball game has ${quarters} quarters of ${minPerQ} minutes each. How many total minutes?`,
      hint: `Multiply: ${quarters} × ${minPerQ}`,
      choices: choices.map(c => `${c} minutes`),
      correctIndex,
      playerFact: 'NBA quarters are 12 minutes, but college quarters are only 10!',
    };
  });

  // Shot clock subtraction (whole numbers)
  generators.push(() => {
    const p = getRandomPlayer();
    const elapsed = randInt(8, 20);
    const correct = 24 - elapsed;
    const d = generateDistractors(correct, 3, { min: 1 });
    const { choices, correctIndex } = shuffleChoices(correct, d);
    return {
      question: `${p.name} holds the ball for ${elapsed} seconds. The shot clock started at 24. How many seconds are left?`,
      hint: `24 - ${elapsed} = ?`,
      choices: choices.map(c => `${c} seconds`),
      correctIndex,
      playerFact: p.fact,
    };
  });

  // Elapsed time (simple)
  generators.push(() => {
    const startHour = randInt(6, 8);
    const startMin = [0, 15, 30, 45][randInt(0, 3)];
    const duration = [15, 20, 25, 30][randInt(0, 3)];
    let endMin = startMin + duration;
    let endHour = startHour;
    if (endMin >= 60) { endMin -= 60; endHour += 1; }
    const correct = `${endHour}:${String(endMin).padStart(2, '0')} PM`;
    const wrongTimes = [
      `${endHour}:${String((endMin + 10) % 60).padStart(2, '0')} PM`,
      `${endHour}:${String(Math.abs(endMin - 15)).padStart(2, '0')} PM`,
      `${startHour}:${String((startMin + duration + 5) % 60).padStart(2, '0')} PM`,
    ];
    const { choices, correctIndex } = shuffleChoices(correct, wrongTimes);
    return {
      question: `The game starts at ${startHour}:${String(startMin).padStart(2, '0')} PM. Halftime is ${duration} minutes later. What time is halftime?`,
      hint: `Add ${duration} minutes to ${startHour}:${String(startMin).padStart(2, '0')} PM`,
      choices,
      correctIndex,
      playerFact: 'NBA halftime lasts about 15-20 minutes!',
    };
  });

  if (difficulty >= 2) {
    // Shot clock with decimals
    generators.push(() => {
      const p = getRandomPlayer();
      const elapsed = (randInt(100, 220) / 10);
      const correct = Math.round((24 - elapsed) * 10) / 10;
      const d = generateDistractors(correct, 3, { type: 'dec1', min: 0.1 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => v.toFixed(1));
      return {
        question: `${p.name} uses ${elapsed.toFixed(1)} seconds of the 24-second shot clock. How much time remains?`,
        hint: `24.0 - ${elapsed.toFixed(1)} = ?`,
        choices: choices.map(c => `${c}s`),
        correctIndex,
        playerFact: p.fact,
      };
    });

    // Minutes played addition
    generators.push(() => {
      const p = getRandomPlayer();
      const q1 = randInt(8, 12);
      const q2 = randInt(6, 12);
      const q3 = randInt(8, 12);
      const q4 = randInt(4, 12);
      const correct = q1 + q2 + q3 + q4;
      const d = generateDistractors(correct, 3, { min: 20 });
      const { choices, correctIndex } = shuffleChoices(correct, d);
      return {
        question: `${p.name} played ${q1}, ${q2}, ${q3}, and ${q4} minutes in 4 quarters. Total minutes played?`,
        hint: `Add: ${q1} + ${q2} + ${q3} + ${q4}`,
        choices: choices.map(c => `${c} min`),
        correctIndex,
        playerFact: p.fact,
      };
    });
  }

  if (difficulty >= 3) {
    // Decimal addition/subtraction
    generators.push(() => {
      const p = getRandomPlayer();
      const a = (randInt(20, 120) / 10);
      const b = (randInt(10, 80) / 10);
      const correct = Math.round((a + b) * 10) / 10;
      const d = generateDistractors(correct, 3, { type: 'dec1', min: 1 });
      const { choices, correctIndex } = shuffleChoices(correct, d, v => v.toFixed(1));
      return {
        question: `${p.name} took ${a.toFixed(1)} seconds on one play and ${b.toFixed(1)} seconds on the next. Total time used?`,
        hint: `Add: ${a.toFixed(1)} + ${b.toFixed(1)}`,
        choices: choices.map(c => `${c}s`),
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
