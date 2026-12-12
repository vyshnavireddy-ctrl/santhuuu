import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KeyRound, Lock, Sparkles, Unlock } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

const HEART_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 7) % 86}%`,
  delay: i * 0.12,
  symbol: i % 2 === 0 ? '💜' : '💗',
}));

export default function SecretGarden({ onSparkleBurst, notify }) {
  const { secretGarden } = universeConfig;
  const [passwordInput, setPasswordInput] = useState('');
  const [doorOpen, setDoorOpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordInput.trim().toLowerCase() === secretGarden.password.trim().toLowerCase()) {
      setHasError(false);
      setDoorOpen(true);
      onSparkleBurst?.();
      notify?.('The Secret Garden door swung open! 🌷', '🔓');
      setTimeout(() => {
        setIsUnlocked(true);
      }, 650);
    } else {
      setHasError(true);
      notify?.('Oops, wrong magic word! Check the hint 🌸', '🔐');
      setTimeout(() => setHasError(false), 500);
    }
  };

  return (
    <section className="section-stage" aria-label="Secret Garden surprise">
      <div className="section-header">
        <span className="section-pill">🌷 Enchanted Secret Door</span>
        <h2 className="section-title">
          {isUnlocked ? secretGarden.unlockedTitle : secretGarden.lockedTitle}
        </h2>
        <p className="section-subtitle">{secretGarden.lockedSubtitle}</p>
      </div>

      <div className="clay-card secret-garden-card">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.form
              key="locked-door-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              {/* Magical Double Garden Door with Animated Key */}
              <div
                className={`magic-door-frame ${doorOpen ? 'open' : ''}`}
                aria-hidden="true"
              >
                <div className="door-leaf left" />
                <div className="door-leaf right" />
                <motion.div
                  className="door-keyhole-glow"
                  animate={
                    doorOpen
                      ? { scale: 1.25, rotate: 90, opacity: 0 }
                      : { y: [0, -5, 0] }
                  }
                  transition={{ duration: doorOpen ? 0.5 : 2.8, repeat: doorOpen ? 0 : Infinity }}
                >
                  {doorOpen ? <Unlock size={24} /> : <KeyRound size={24} />}
                </motion.div>
              </div>

              <label
                htmlFor="secret-garden-password"
                style={{
                  display: 'block',
                  fontWeight: 800,
                  marginBottom: 12,
                  color: 'var(--text-main)',
                }}
              >
                Enter the secret garden key to open the door:
              </label>

              <motion.div
                animate={hasError ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <input
                  id="secret-garden-password"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Type secret bloom word..."
                  className="secret-input"
                />
              </motion.div>

              {hasError && (
                <p style={{ color: '#c4316b', fontWeight: 800, margin: '10px 0 0' }}>
                  Not quite that magic word! Try again 💜
                </p>
              )}

              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <button type="submit" className="magic-btn">
                  <Lock size={16} />
                  <span>Open Secret Door</span>
                </button>
                <button
                  type="button"
                  className="magic-btn-soft"
                  onClick={() => setShowHint((prev) => !prev)}
                >
                  {showHint ? 'Hide Hint' : 'Need a Hint? 💡'}
                </button>
              </div>

              {showHint && (
                <p
                  style={{
                    marginTop: 14,
                    padding: '10px 14px',
                    borderRadius: 14,
                    background: 'rgba(255, 255, 255, 0.88)',
                    fontWeight: 700,
                    color: 'var(--deep-purple)',
                  }}
                >
                  {secretGarden.hint}
                </p>
              )}
            </motion.form>
          ) : (
            <motion.div
              key="unlocked-garden-note"
              className="garden-bloom-reveal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              {/* Floating Heart Particles */}
              <div
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                aria-hidden="true"
              >
                {HEART_PARTICLES.map((h) => (
                  <motion.span
                    key={h.id}
                    initial={{ opacity: 0, y: 120 }}
                    animate={{ opacity: [0, 0.9, 0], y: -140 }}
                    transition={{
                      duration: 3.4,
                      delay: h.delay,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                    }}
                    style={{
                      position: 'absolute',
                      left: h.left,
                      bottom: 10,
                      fontSize: '1.15rem',
                    }}
                  >
                    {h.symbol}
                  </motion.span>
                ))}
              </div>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: '2.6rem', marginBottom: 8 }}>🌸🦋🌷✨</div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: '#e8fbf2',
                    color: '#22704e',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    marginBottom: 14,
                  }}
                >
                  <Unlock size={15} />
                  <span>Hidden Letter Unlocked</span>
                </div>

                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '1.1rem',
                    lineHeight: 1.68,
                    fontWeight: 700,
                    color: 'var(--text-main)',
                  }}
                >
                  {secretGarden.secretNote}
                </p>

                <p
                  style={{
                    margin: '0 0 20px',
                    fontFamily: 'var(--font-hand)',
                    fontSize: '1.7rem',
                    fontWeight: 700,
                    color: 'var(--pink-deep)',
                  }}
                >
                  {secretGarden.secretPromise}
                </p>

                <button
                  type="button"
                  className="magic-btn-soft"
                  onClick={() => {
                    setIsUnlocked(false);
                    setDoorOpen(false);
                    setPasswordInput('');
                  }}
                >
                  <Sparkles size={15} />
                  <span>Close Garden Door</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
