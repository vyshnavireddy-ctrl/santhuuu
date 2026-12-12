import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Sparkles, Unlock } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';
import { PastelButterfly } from '../Atmosphere/MagicalBackdrop';

const UNLOCK_PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  symbol: i % 3 === 0 ? '💕' : i % 3 === 1 ? '🦋' : '✨',
  x: (Math.random() - 0.5) * 320,
  y: -70 - Math.random() * 190,
  rotate: (Math.random() - 0.5) * 90,
  delay: Math.random() * 0.25,
}));

export default function PasswordGate({ onUnlockSuccess }) {
  const { passwordGate } = universeConfig;
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('locked'); // 'locked' | 'error' | 'unlocked'
  const [feedback, setFeedback] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'unlocked') return;

    if (password.length === 0) {
      setStatus('error');
      setFeedback(passwordGate.emptyMessage);
      setShakeKey((k) => k + 1);
      return;
    }

    // Exact case-sensitive match against VS1613
    if (password === passwordGate.password) {
      setStatus('unlocked');
      setFeedback(passwordGate.successMessage);
      setTimeout(() => {
        onUnlockSuccess?.();
      }, 1550);
    } else {
      setStatus('error');
      setFeedback(passwordGate.errorMessage);
      setShakeKey((k) => k + 1);
    }
  };

  const isUnlocked = status === 'unlocked';

  return (
    <main className="welcome-screen gate-screen" aria-label="Password Protected Welcome Gate">
      {/* Decorative Floating Butterflies & Flowers around the Gate */}
      <div className="gate-decor-layer" aria-hidden="true">
        <span className="gate-float-item" style={{ top: '14%', left: '14%' }}>
          🌸
        </span>
        <span className="gate-float-item" style={{ top: '20%', right: '14%', animationDelay: '-1.5s' }}>
          ✨
        </span>
        <span className="gate-float-item" style={{ bottom: '18%', left: '16%', animationDelay: '-2.6s' }}>
          🌷
        </span>
        <span className="gate-float-item" style={{ bottom: '16%', right: '15%', animationDelay: '-0.8s' }}>
          ⭐
        </span>
        <div className="gate-butterfly" style={{ top: '24%', left: '10%' }}>
          <PastelButterfly wingA="#FFD6E7" wingB="#B99AE8" />
        </div>
        <div className="gate-butterfly" style={{ bottom: '24%', right: '10%', animationDelay: '-3s' }}>
          <PastelButterfly wingA="#DCC6F5" wingB="#ff9fd0" />
        </div>
      </div>

      <motion.div
        className={`welcome-card gate-card-3d ${isUnlocked ? 'gate-card-unlocked' : ''}`}
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="welcome-3d-ornament welcome-orb-left" aria-hidden="true" />
        <div className="welcome-3d-ornament welcome-orb-right" aria-hidden="true" />

        {/* Celebration Particles on Correct Password */}
        <AnimatePresence>
          {isUnlocked && (
            <div className="gate-burst-layer" aria-hidden="true">
              {UNLOCK_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    x: p.x,
                    y: p.y,
                    scale: [0.5, 1.3, 1],
                    rotate: p.rotate,
                  }}
                  transition={{ duration: 1.35, delay: p.delay, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '44%',
                    fontSize: '1.45rem',
                    pointerEvents: 'none',
                  }}
                >
                  {p.symbol}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Glowing Animated Lock */}
        <motion.div
          className={`gate-lock-badge ${isUnlocked ? 'unlocked' : ''}`}
          animate={
            isUnlocked
              ? { scale: [1, 1.2, 1.08], rotate: [0, -10, 8, 0] }
              : { y: [0, -6, 0] }
          }
          transition={
            isUnlocked
              ? { duration: 0.65, ease: 'easeOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          aria-hidden="true"
        >
          {isUnlocked ? <Unlock size={34} /> : <Lock size={34} />}
        </motion.div>

        <div>
          <span className="section-pill">🔐 Secret Birthday Portal</span>
        </div>

        <h1 className="welcome-headline" style={{ fontSize: 'clamp(1.75rem, 4.6vw, 2.65rem)' }}>
          {passwordGate.heading}
        </h1>
        <p className="welcome-subtitle" style={{ marginBottom: 24 }}>
          {passwordGate.subtitle}
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <motion.div
            key={shakeKey}
            animate={
              status === 'error'
                ? { x: [0, -10, 10, -7, 7, -3, 3, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.42 }}
            className="gate-input-wrap"
          >
            <span className="gate-input-icon" aria-hidden="true">
              {isUnlocked ? <Unlock size={18} /> : <Lock size={18} />}
            </span>

            <label htmlFor="universe-entry-password" className="sr-only">
              Enter the secret password
            </label>
            <input
              id="universe-entry-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              disabled={isUnlocked}
              onChange={(e) => {
                setPassword(e.target.value);
                if (status === 'error') {
                  setStatus('locked');
                  setFeedback('');
                }
              }}
              placeholder="Enter secret password..."
              className="gate-password-input"
              autoComplete="off"
              autoFocus
            />

            <button
              type="button"
              className="gate-toggle-visibility"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
              disabled={isUnlocked}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </motion.div>

          <AnimatePresence mode="wait">
            {feedback && (
              <motion.p
                key={feedback}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                aria-live="polite"
                className={`gate-feedback ${isUnlocked ? 'success' : 'error'}`}
              >
                {feedback}
              </motion.p>
            )}
          </AnimatePresence>

          <div style={{ marginTop: 22 }}>
            <motion.button
              type="submit"
              className="enter-glow-btn"
              whileHover={{ scale: isUnlocked ? 1 : 1.04, y: isUnlocked ? 0 : -3 }}
              whileTap={{ scale: isUnlocked ? 1 : 0.97 }}
              disabled={isUnlocked}
            >
              <Sparkles size={20} />
              <span>{isUnlocked ? 'Opening Fairyland...' : passwordGate.buttonText}</span>
            </motion.button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}
