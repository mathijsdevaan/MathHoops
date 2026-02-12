import { useState, useCallback, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getModule } from '../modules';
import { generateProblems } from '../engine/problemGenerator';
import ProblemCard from '../components/ProblemCard';
import AnswerButton from '../components/AnswerButton';
import ShotClock from '../components/ShotClock';
import BoxScore from '../components/BoxScore';

const SHOT_CLOCK_SECONDS = 45;
const PAUSE_AFTER_ANSWER_MS = 10000; // 10 seconds to read feedback & fun facts
const PAUSE_AFTER_LAST_MS = 10000;

const FEEDBACK_MESSAGES = {
  correct1: ['Swish!', 'Nothing but net!', 'Splash!', 'Money!', 'And-1!'],
  correct2: ['Nice save!', 'Off the backboard... in!', 'Second chance bucket!'],
  wrong: ['Brick!', 'Off the rim!', 'Airball!', 'Shot blocked!'],
};

function randomMsg(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function PlayMode() {
  const { courtId } = useParams();
  const { gameData, updateProgress, incrementStreak, resetStreak } = useGame();
  const mod = getModule(courtId);

  const [problems] = useState(() => {
    if (!mod) return [];
    const mastery = gameData.courts[courtId]?.mastery || 0;
    let diff = 1;
    if (mastery >= 60) diff = 3;
    else if (mastery >= 30) diff = 2;
    return generateProblems(mod, diff);
  });

  const [current, setCurrent] = useState(0);
  const [attempt, setAttempt] = useState(1);
  const [answerStates, setAnswerStates] = useState([null, null, null, null]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);
  const [clockRunning, setClockRunning] = useState(true);
  const [clockKey, setClockKey] = useState(0);
  const [finished, setFinished] = useState(false);
  const [playerFact, setPlayerFact] = useState(null);
  const [showNextBtn, setShowNextBtn] = useState(false);
  const buzzerRef = useRef(false);
  const streakRef = useRef(0);
  const autoAdvanceRef = useRef(null);

  const problem = problems[current];

  const finishGame = useCallback((finalResults, finalScore) => {
    setFinished(true);
    setClockRunning(false);
    setShowNextBtn(false);
    const correct = finalResults.filter(r => r.correct).length;
    updateProgress(courtId, correct, finalResults.length, finalScore, {
      endStreak: streakRef.current,
      buzzerBeater: buzzerRef.current,
    });
  }, [courtId, updateProgress]);

  const nextQuestion = useCallback(() => {
    clearTimeout(autoAdvanceRef.current);
    const nextIdx = current + 1;
    if (nextIdx >= problems.length) {
      finishGame(results, score);
    } else {
      setCurrent(nextIdx);
      setAttempt(1);
      setAnswerStates([null, null, null, null]);
      setFeedback(null);
      setShowHint(false);
      setPlayerFact(null);
      setShowNextBtn(false);
      setClockRunning(true);
      setClockKey(k => k + 1);
    }
  }, [current, problems.length, results, score, finishGame]);

  // Schedule auto-advance after answer, but allow manual skip via Next button
  const scheduleAdvance = useCallback((newResults, newScore, isLast) => {
    setShowNextBtn(true);
    clearTimeout(autoAdvanceRef.current);
    if (isLast) {
      autoAdvanceRef.current = setTimeout(() => finishGame(newResults, newScore), PAUSE_AFTER_LAST_MS);
    } else {
      autoAdvanceRef.current = setTimeout(nextQuestion, PAUSE_AFTER_ANSWER_MS);
    }
  }, [nextQuestion, finishGame]);

  const handleNext = useCallback(() => {
    clearTimeout(autoAdvanceRef.current);
    const isLast = current + 1 >= problems.length;
    if (isLast) {
      finishGame(results, score);
    } else {
      nextQuestion();
    }
  }, [current, problems.length, results, score, finishGame, nextQuestion]);

  const handleAnswer = useCallback((choiceIdx) => {
    if (!problem) return;
    setClockRunning(false);

    const isCorrect = choiceIdx === problem.correctIndex;

    if (isCorrect) {
      const pts = attempt === 1 ? 2 : 1;
      const newScore = score + pts;
      setScore(newScore);
      streakRef.current += 1;
      incrementStreak();

      const newStates = [...answerStates];
      newStates[choiceIdx] = 'correct';
      setAnswerStates(newStates);
      setFeedback(attempt === 1 ? randomMsg(FEEDBACK_MESSAGES.correct1) : randomMsg(FEEDBACK_MESSAGES.correct2));
      setPlayerFact(problem.playerFact || null);

      const newResults = [...results, { correct: true, points: pts }];
      setResults(newResults);

      const isLast = current + 1 >= problems.length;
      scheduleAdvance(newResults, newScore, isLast);
    } else {
      const newStates = [...answerStates];
      newStates[choiceIdx] = 'wrong';

      if (attempt === 1) {
        setAttempt(2);
        setAnswerStates(newStates);
        setFeedback(randomMsg(FEEDBACK_MESSAGES.wrong) + ' Try again!');
        setShowHint(true);
        setClockRunning(true);
        streakRef.current = 0;
        resetStreak();
      } else {
        newStates[problem.correctIndex] = 'reveal';
        setAnswerStates(newStates);
        setFeedback('The correct answer was ' + problem.choices[problem.correctIndex]);
        setPlayerFact(problem.playerFact || null);
        streakRef.current = 0;
        resetStreak();

        const newResults = [...results, { correct: false, points: 0 }];
        setResults(newResults);

        const isLast = current + 1 >= problems.length;
        scheduleAdvance(newResults, score, isLast);
      }
    }
  }, [problem, attempt, score, answerStates, results, current, problems.length, scheduleAdvance, incrementStreak, resetStreak]);

  const handleExpire = useCallback(() => {
    if (!problem) return;
    const newStates = [null, null, null, null];
    newStates[problem.correctIndex] = 'reveal';
    setAnswerStates(newStates);
    setFeedback('Shot clock violation! Time ran out.');
    setPlayerFact(problem.playerFact || null);
    streakRef.current = 0;
    resetStreak();

    const newResults = [...results, { correct: false, points: 0 }];
    setResults(newResults);

    const isLast = current + 1 >= problems.length;
    scheduleAdvance(newResults, score, isLast);
  }, [problem, results, current, problems.length, score, scheduleAdvance, resetStreak]);

  if (!mod) return <p>Court not found.</p>;

  if (finished) {
    return (
      <BoxScore
        results={results}
        score={score}
        courtName={mod.name}
        onPlayAgain={() => window.location.reload()}
      />
    );
  }

  if (!problem) return <p>Loading...</p>;

  const disabled = answerStates.some(s => s === 'correct' || s === 'reveal');

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.2rem' }}>{mod.icon}</span>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{mod.name}</span>
        </div>
        <ShotClock key={clockKey} seconds={SHOT_CLOCK_SECONDS} running={clockRunning} onExpire={handleExpire} />
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 12,
      }}>
        <div style={{
          background: 'var(--navy-light)',
          borderRadius: 20,
          padding: '6px 16px',
          fontSize: '0.85rem',
        }}>
          Score: <span style={{ color: 'var(--orange)', fontWeight: 700 }}>{score}</span>
        </div>
      </div>

      <ProblemCard problem={problem} questionNumber={current + 1} total={problems.length} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {problem.choices.map((choice, i) => (
          <AnswerButton
            key={i}
            label={choice}
            index={i}
            state={answerStates[i]}
            onSelect={handleAnswer}
            disabled={disabled || answerStates[i] === 'wrong'}
          />
        ))}
      </div>

      {feedback && (
        <div className="animate-fade-in" style={{
          textAlign: 'center',
          marginTop: 16,
          padding: 12,
          borderRadius: 'var(--radius)',
          background: feedback.includes('Swish') || feedback.includes('net') || feedback.includes('Splash') || feedback.includes('Money') || feedback.includes('And-1') || feedback.includes('save') || feedback.includes('backboard') || feedback.includes('Second')
            ? 'rgba(40, 167, 69, 0.15)'
            : 'rgba(220, 53, 69, 0.15)',
          fontSize: '1.1rem',
          fontWeight: 700,
        }}>
          {feedback}
        </div>
      )}

      {showHint && problem.hint && (
        <div className="animate-fade-in" style={{
          marginTop: 8,
          padding: 10,
          borderRadius: 8,
          background: 'rgba(245, 132, 38, 0.1)',
          border: '1px solid var(--orange)',
          fontSize: '0.85rem',
          color: 'var(--orange)',
        }}>
          Hint: {problem.hint}
        </div>
      )}

      {playerFact && (
        <div className="animate-fade-in" style={{
          marginTop: 8,
          padding: 10,
          borderRadius: 8,
          background: 'rgba(222, 184, 135, 0.1)',
          fontSize: '0.85rem',
          color: 'var(--hardwood)',
        }}>
          {playerFact}
        </div>
      )}

      {showNextBtn && (
        <button
          className="btn-primary animate-fade-in"
          style={{ width: '100%', marginTop: 16, fontSize: '1rem' }}
          onClick={handleNext}
        >
          Next Question →
        </button>
      )}
    </div>
  );
}
