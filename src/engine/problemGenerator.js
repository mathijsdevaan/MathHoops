/**
 * Takes a module and difficulty level, returns 10 randomized problems.
 * Each module provides its own generateProblems(difficulty) function.
 */
export function generateProblems(mod, difficulty = 1) {
  if (!mod || typeof mod.generateProblems !== 'function') {
    return [];
  }
  return mod.generateProblems(difficulty);
}

/**
 * Utility: generate plausible wrong answers near the correct one.
 */
export function generateDistractors(correct, count = 3, { type = 'int', min = 1 } = {}) {
  const distractors = new Set();
  const val = typeof correct === 'string' ? parseFloat(correct) : correct;
  let attempts = 0;

  while (distractors.size < count && attempts < 50) {
    attempts++;
    const offset = Math.ceil(Math.random() * Math.max(5, Math.abs(val) * 0.3)) * (Math.random() > 0.5 ? 1 : -1);
    let d = val + offset;
    if (d < min) d = val + Math.abs(offset);
    if (type === 'int') d = Math.round(d);
    if (type === 'dec1') d = Math.round(d * 10) / 10;
    if (type === 'dec2') d = Math.round(d * 100) / 100;
    if (d !== val && d >= min) distractors.add(d);
  }

  // Fill remaining if needed
  let filler = 1;
  while (distractors.size < count) {
    const d = val + filler * 2;
    if (d !== val) distractors.add(type === 'int' ? Math.round(d) : d);
    filler++;
  }

  return [...distractors].slice(0, count);
}

/**
 * Shuffle choices and return { choices, correctIndex }
 */
export function shuffleChoices(correct, distractors, formatter = String) {
  const all = [
    { value: correct, isCorrect: true },
    ...distractors.map(d => ({ value: d, isCorrect: false })),
  ].sort(() => Math.random() - 0.5);

  return {
    choices: all.map(a => formatter(a.value)),
    correctIndex: all.findIndex(a => a.isCorrect),
  };
}

/**
 * Random int between min and max (inclusive)
 */
export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Pick random item from array
 */
export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
