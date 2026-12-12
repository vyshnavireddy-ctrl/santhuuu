import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Heart, Play, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

const PUZZLE_META = {
  1: { emoji: '🎀', label: '1' },
  2: { emoji: '🦋', label: '2' },
  3: { emoji: '🌸', label: '3' },
  4: { emoji: '🍓', label: '4' },
  5: { emoji: '💖', label: '5' },
  6: { emoji: '⭐', label: '6' },
  7: { emoji: '🧁', label: '7' },
  8: { emoji: '👑', label: '8' },
};

function createShuffledBoard() {
  // Start from solved state and apply valid random moves so it's always 100% solvable
  const board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let emptyIdx = 8;
  let prevIdx = -1;
  for (let step = 0; step < 48; step++) {
    const r = Math.floor(emptyIdx / 3);
    const c = emptyIdx % 3;
    const neighbors = [];
    if (r > 0) neighbors.push(emptyIdx - 3);
    if (r < 2) neighbors.push(emptyIdx + 3);
    if (c > 0) neighbors.push(emptyIdx - 1);
    if (c < 2) neighbors.push(emptyIdx + 1);
    const filtered = neighbors.filter((n) => n !== prevIdx);
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    prevIdx = emptyIdx;
    emptyIdx = pick;
  }
  return board;
}

function isBoardSolved(board) {
  for (let i = 0; i < 8; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[8] === 0;
}

export default function FunZone({ onSparkleBurst, notify }) {
  const { quiz, funnyMessages } = universeConfig;
  const questions = quiz.questions;

  const [activeGame, setActiveGame] = useState('quiz');

  // 1. Friendship Quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // 2. Memory Puzzle state
  const [board, setBoard] = useState(() => createShuffledBoard());
  const [moves, setMoves] = useState(0);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  // 3. Catch the Hearts state
  const [heartsRunning, setHeartsRunning] = useState(false);
  const [heartsScore, setHeartsScore] = useState(0);
  const [heartsTime, setHeartsTime] = useState(20);
  const [heartsFinished, setHeartsFinished] = useState(false);
  const [hearts, setHearts] = useState([]);

  // 4. Fortune Cookie state
  const [cookieOpen, setCookieOpen] = useState(false);
  const [funnyIndex, setFunnyIndex] = useState(0);

  // Quiz handlers
  const currentQuestion = questions[currentIndex];
  const progressPct = ((currentIndex + (isFinished ? 1 : 0)) / questions.length) * 100;

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
      notify?.('Bestie bonus point! ✨', '💖');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      onSparkleBurst?.();
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const resultTier =
    quiz.resultMessages.find((tier) => score >= tier.minScore) ||
    quiz.resultMessages[quiz.resultMessages.length - 1];

  // Memory Puzzle handlers
  const handleTileClick = (idx) => {
    if (puzzleSolved) return;
    const emptyIdx = board.indexOf(0);
    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(emptyIdx / 3);
    const c2 = emptyIdx % 3;
    const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
    if (!isAdjacent) return;

    const next = [...board];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    setBoard(next);
    setMoves((m) => m + 1);

    if (isBoardSolved(next)) {
      setPuzzleSolved(true);
      onSparkleBurst?.();
      notify?.('Yay! You solved the Magical Tile Puzzle! 🧩', '🎉');
    }
  };

  const resetPuzzle = () => {
    setBoard(createShuffledBoard());
    setMoves(0);
    setPuzzleSolved(false);
  };

  // Catch the Hearts timers
  useEffect(() => {
    if (!heartsRunning) return;

    const countdown = setInterval(() => {
      setHeartsTime((t) => {
        if (t <= 1) {
          setHeartsRunning(false);
          setHeartsFinished(true);
          setHearts([]);
          onSparkleBurst?.();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const spawner = setInterval(() => {
      const id = Date.now() + Math.random();
      const isGolden = Math.random() > 0.78;
      setHearts((prev) => [
        ...prev.slice(-8),
        {
          id,
          x: 10 + Math.random() * 80,
          y: 12 + Math.random() * 76,
          symbol: isGolden ? '🌟' : Math.random() > 0.5 ? '💖' : '💜',
          points: isGolden ? 3 : 1,
        },
      ]);
    }, 620);

    return () => {
      clearInterval(countdown);
      clearInterval(spawner);
    };
  }, [heartsRunning, onSparkleBurst]);

  const startHeartsGame = () => {
    setHeartsScore(0);
    setHeartsTime(20);
    setHeartsFinished(false);
    setHearts([
      { id: 1, x: 35, y: 45, symbol: '💖', points: 1 },
      { id: 2, x: 65, y: 55, symbol: '💜', points: 1 },
    ]);
    setHeartsRunning(true);
  };

  const catchHeart = (heart) => {
    if (!heartsRunning) return;
    setHeartsScore((s) => s + heart.points);
    setHearts((prev) => prev.filter((h) => h.id !== heart.id));
  };

  // Fortune Cookie handler
  const crackFortuneCookie = () => {
    let next = Math.floor(Math.random() * funnyMessages.length);
    if (funnyMessages.length > 1 && next === funnyIndex) {
      next = (next + 1) % funnyMessages.length;
    }
    setFunnyIndex(next);
    setCookieOpen(true);
    notify?.('Pastel fortune cookie cracked open! 🥠', '✨');
  };

  return (
    <section className="section-stage" aria-label="Friendship Fun Zone">
      <div className="section-header">
        <span className="section-pill">🎮 Bestie Arcade V2</span>
        <h2 className="section-title">Friendship Fun Zone</h2>
        <p className="section-subtitle">
          Play the Bestie Quiz, slide the Memory Puzzle, Catch Falling Hearts, or crack a Pastel
          Fortune Cookie!
        </p>
      </div>

      {/* Game Selector Tabs */}
      <div className="funzone-tabs-wrap">
        <div className="funzone-tabs" role="tablist" aria-label="Fun Zone Games">
          {[
            { id: 'quiz', label: '🧠 Friendship Quiz' },
            { id: 'puzzle', label: '🧩 Memory Puzzle' },
            { id: 'hearts', label: '💖 Catch the Hearts' },
            { id: 'cookie', label: '🥠 Fortune Cookie' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeGame === tab.id}
              className={activeGame === tab.id ? 'magic-btn' : 'magic-btn-soft'}
              onClick={() => setActiveGame(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Friendship Quiz */}
      {activeGame === 'quiz' && (
        <div className="clay-card" style={{ padding: 28, maxWidth: 680, margin: '0 auto' }}>
          <div className="quiz-progress-track" aria-hidden="true">
            <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          {!isFinished ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  color: 'var(--deep-purple)',
                }}
              >
                <span>
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span>Score: {score} ✨</span>
              </div>

              <h3
                style={{
                  margin: '0 0 18px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  lineHeight: 1.35,
                }}
              >
                {currentQuestion.question}
              </h3>

              <div style={{ display: 'grid', gap: 10 }}>
                {currentQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  let extraClass = '';
                  if (selectedOption !== null) {
                    if (isCorrect) extraClass = 'selected-correct';
                    else if (isPicked) extraClass = 'selected-wrong';
                  }

                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      disabled={selectedOption !== null}
                      className={`quiz-option-btn ${extraClass}`}
                      onClick={() => handleSelectOption(idx)}
                      whileHover={selectedOption === null ? { x: 4 } : undefined}
                      whileTap={selectedOption === null ? { scale: 0.99 } : undefined}
                    >
                      <span className="quiz-option-badge" aria-hidden="true">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </motion.button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    marginTop: 16,
                    padding: '12px 16px',
                    borderRadius: 16,
                    background: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: 700,
                    color: 'var(--deep-purple)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <span>💬 {currentQuestion.reaction}</span>
                  <button type="button" className="magic-btn" onClick={handleNext}>
                    {currentIndex + 1 < questions.length ? 'Next Question ➜' : 'See Results 🎉'}
                  </button>
                </motion.div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '10px 6px' }}
            >
              <div className="section-pill">{resultTier.badge}</div>
              <h3
                style={{
                  margin: '8px 0 8px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                }}
              >
                Score: {score}/{questions.length} — {resultTier.title}
              </h3>
              <p
                style={{
                  margin: '0 auto 22px',
                  maxWidth: 440,
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  lineHeight: 1.55,
                }}
              >
                {resultTier.message}
              </p>
              <button type="button" className="magic-btn" onClick={handleRestartQuiz}>
                <RotateCcw size={17} />
                <span>Play Quiz Again</span>
              </button>
            </motion.div>
          )}
        </div>
      )}

      {/* 2. Memory Sliding Puzzle */}
      {activeGame === 'puzzle' && (
        <div
          className="clay-card"
          style={{ padding: 28, maxWidth: 520, margin: '0 auto', textAlign: 'center' }}
        >
          <div className="section-pill">🧩 3x3 Pastel Slide Puzzle</div>
          <h3 style={{ margin: '4px 0 6px', fontFamily: 'var(--font-display)' }}>
            Arrange Tiles 1 to 8 in Order!
          </h3>
          <p style={{ margin: '0 0 16px', fontWeight: 700, color: 'var(--text-muted)' }}>
            Tap any tile next to the empty space to slide it · Moves: <strong>{moves}</strong>
          </p>

          <div className="puzzle-grid">
            {board.map((val, idx) => {
              if (val === 0) {
                return <div key={`empty-${idx}`} className="puzzle-tile empty" aria-hidden="true" />;
              }
              const meta = PUZZLE_META[val];
              return (
                <motion.button
                  key={val}
                  layout
                  type="button"
                  className="puzzle-tile"
                  onClick={() => handleTileClick(idx)}
                  aria-label={`Puzzle tile ${val}`}
                >
                  <span style={{ fontSize: '1.35rem', lineHeight: 1 }}>{meta.emoji}</span>
                  <span style={{ fontSize: '0.9rem' }}>{meta.label}</span>
                </motion.button>
              );
            })}
          </div>

          {puzzleSolved && (
            <p style={{ fontWeight: 800, color: '#1f704c', margin: '0 0 14px' }}>
              🎉 Puzzle Complete in {moves} moves! Pure genius, Santhuuu!
            </p>
          )}

          <button type="button" className="magic-btn-soft" onClick={resetPuzzle}>
            <Shuffle size={16} />
            <span>Shuffle New Puzzle</span>
          </button>
        </div>
      )}

      {/* 3. Catch the Hearts */}
      {activeGame === 'hearts' && (
        <div
          className="clay-card"
          style={{ padding: 26, maxWidth: 620, margin: '0 auto', textAlign: 'center' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <span className="section-pill" style={{ marginBottom: 0 }}>
              <Heart size={15} /> Score: {heartsScore}
            </span>
            <span className="section-pill" style={{ marginBottom: 0 }}>
              ⏱️ Time Left: {heartsTime}s
            </span>
          </div>

          <div className="hearts-arena">
            {!heartsRunning && !heartsFinished && (
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                }}
              >
                <div style={{ fontSize: '2.6rem', marginBottom: 8 }}>💖💜🌟</div>
                <p style={{ margin: '0 0 14px', fontWeight: 800, maxWidth: 340 }}>
                  Tap as many floating hearts as you can in 20 seconds! Golden stars = +3 pts!
                </p>
                <button type="button" className="magic-btn" onClick={startHeartsGame}>
                  <Play size={17} />
                  <span>Start Catching Hearts</span>
                </button>
              </div>
            )}

            {heartsRunning &&
              hearts.map((h) => (
                <motion.button
                  key={h.id}
                  type="button"
                  className="falling-heart-btn"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.9, 1.15, 1], opacity: 1 }}
                  whileTap={{ scale: 1.4 }}
                  onClick={() => catchHeart(h)}
                  aria-label="Catch heart"
                >
                  {h.symbol}
                </motion.button>
              ))}

            {heartsFinished && (
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                }}
              >
                <div className="section-pill">🏆 Final Heart Score</div>
                <h3 style={{ margin: '6px 0 8px', fontFamily: 'var(--font-display)', fontSize: '1.7rem' }}>
                  You Caught {heartsScore} Points of Love! 💕
                </h3>
                <button type="button" className="magic-btn" onClick={startHeartsGame}>
                  <RotateCcw size={16} />
                  <span>Play Again</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. 3D-Inspired Fortune Cookie */}
      {activeGame === 'cookie' && (
        <div
          className="clay-card"
          style={{ padding: 28, maxWidth: 540, margin: '0 auto', textAlign: 'center' }}
        >
          <div className="section-pill">🥠 Pastel Fortune Cookie</div>
          <h3 style={{ margin: '4px 0 8px', fontFamily: 'var(--font-display)' }}>
            Crack Open a Bestie Fortune!
          </h3>

          <motion.button
            type="button"
            onClick={crackFortuneCookie}
            whileHover={{ scale: 1.07, rotate: -3 }}
            whileTap={{ scale: 0.94 }}
            animate={cookieOpen ? { rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] } : undefined}
            style={{
              margin: '16px auto',
              width: 124,
              height: 124,
              borderRadius: '50%',
              border: '3px solid #ffffff',
              background: 'linear-gradient(145deg, #ffe7b8, #FFD6E7)',
              boxShadow: 'var(--shadow-clay)',
              fontSize: '3.6rem',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
            }}
            aria-label="Crack open fortune cookie"
          >
            🥠
          </motion.button>

          <motion.div
            key={`${cookieOpen}-${funnyIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              minHeight: 108,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 18,
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.9)',
              border: '1.5px solid rgba(255, 190, 224, 0.85)',
              fontWeight: 700,
              fontSize: '1.04rem',
              lineHeight: 1.55,
              marginBottom: 18,
            }}
          >
            {cookieOpen
              ? funnyMessages[funnyIndex]
              : 'Tap the glowing fortune cookie above to reveal a funny birthday message! ✨'}
          </motion.div>

          <button type="button" className="magic-btn" onClick={crackFortuneCookie}>
            {cookieOpen ? <Dices size={18} /> : <Sparkles size={18} />}
            <span>{cookieOpen ? 'Crack Another Fortune 😂' : 'Open Fortune Cookie 🥠'}</span>
          </button>
        </div>
      )}
    </section>
  );
}
