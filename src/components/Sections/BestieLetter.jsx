import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { PastelButterfly } from '../Atmosphere/MagicalBackdrop';

const LETTER_PARAGRAPHS = [
  {
    text: 'Heheee Santhuuuuuuuu! 🥹🎀💗',
    highlight: true,
  },
  {
    text: "We both fight like there is no tomorrow, argue over the silliest things, irritate each other for no reason and sometimes act like we are enemies. 😂😭 But at the end of the day, you're still my favourite person and my forever bestieee! 🫂💕",
    highlight: false,
  },
  {
    text: "I know we have had so many conflicts, misunderstandings and little arguments, but none of that can change how special our friendship is to me. 🥺💗 No matter how many times we fight, I'll always choose our friendship.",
    highlight: false,
  },
  {
    text: "Sometimes we may not agree with each other, sometimes we may get angry, and sometimes we may not even talk properly, but please remember one thing: I'll always be there for you, whenever you need me and whatever happens. 🫶🏻🌷",
    highlight: true,
  },
  {
    text: 'You can annoy me, irritate me, fight with me and steal my peace 😂, but you are not allowed to forget that you have a bestie who genuinely cares about you! 💌',
    highlight: false,
  },
  {
    text: "I don't want a perfect friendship. I just want our silly fights, endless talks, random laughter, crazy moments, stupid jokes and countless memories to continue foreverrr! 🦋✨",
    highlight: false,
  },
  {
    text: 'Even if we fight 100 times, I hope we make up 101 times. Hehehe! 😭😂💕',
    highlight: false,
  },
  {
    text: "No matter where life takes us, I hope we always find our way back to each other. I'll be cheering for you, supporting you, annoying you and standing beside you through all your ups and downs. 🌈💗",
    highlight: false,
  },
  {
    text: "You're not just my best friend, you're my permanent headache with a lifetime membership! 😂🎀",
    highlight: true,
  },
  {
    text: "Love youuu loads, Santhuuuu! Stay crazy, stay happy and never forget that I'll always be your partner in crime! 🧿🫂💞",
    highlight: false,
  },
  {
    text: 'Fights may happen, moods may change, but our friendship is FOREVERRRR! ♾️🌷',
    highlight: true,
  },
];

const HEART_STARS = [
  { x: 50, y: 30 },
  { x: 35, y: 18 },
  { x: 20, y: 28 },
  { x: 18, y: 48 },
  { x: 32, y: 66 },
  { x: 50, y: 82 },
  { x: 68, y: 66 },
  { x: 82, y: 48 },
  { x: 80, y: 28 },
  { x: 65, y: 18 },
];

export default function BestieLetter({ onGoBack, canGoBack, onSparkleBurst, notify }) {
  const [stage, setStage] = useState('envelope'); // 'envelope' | 'opening' | 'letter'
  const [visibleLines, setVisibleLines] = useState(0);
  const [showFinale, setShowFinale] = useState(false);
  const [scrollSparkles, setScrollSparkles] = useState([]);
  const lastScrollSparkleRef = useRef(0);

  useEffect(() => {
    if (stage !== 'letter') return;
    if (visibleLines >= LETTER_PARAGRAPHS.length) {
      const t = setTimeout(() => {
        setShowFinale(true);
        onSparkleBurst?.();
      }, 450);
      return () => clearTimeout(t);
    }

    const timer = setTimeout(() => {
      setVisibleLines((v) => v + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [stage, visibleLines, onSparkleBurst]);

  const handleOpenEnvelope = () => {
    if (stage !== 'envelope') return;
    setStage('opening');
    notify?.('Breaking the heart wax seal... 💌', '💗');
    setTimeout(() => {
      setStage('letter');
      setVisibleLines(1);
    }, 950);
  };

  const handleReplay = () => {
    setShowFinale(false);
    setVisibleLines(0);
    setStage('envelope');
    notify?.('Ready to open your letter again! 💌', '✨');
  };

  const handleLetterScroll = () => {
    const now = Date.now();
    if (now - lastScrollSparkleRef.current < 240) return;
    lastScrollSparkleRef.current = now;

    const id = now + Math.random();
    const x = 15 + Math.random() * 70;
    const y = 15 + Math.random() * 70;
    setScrollSparkles((prev) => [...prev.slice(-6), { id, x, y }]);
    setTimeout(() => {
      setScrollSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 750);
  };

  return (
    <section className="section-stage" aria-label="A Little Letter For You, Santhuuu">
      <div className="section-header">
        <span className="section-pill">💌 Forever Bestie Letter</span>
        <h2 className="section-title">A Little Letter For You, Santhuuu 💗</h2>
        <p className="section-subtitle">
          A special heartfelt note sealed with lavender magic and endless bestie love.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {stage !== 'letter' ? (
          <motion.div
            key="envelope-scene"
            className="clay-card letter-envelope-stage"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35 }}
          >
            {/* Floating Decorations around Envelope */}
            <div className="envelope-decor-layer" aria-hidden="true">
              <span className="env-float" style={{ top: '12%', left: '10%' }}>
                🌸
              </span>
              <span className="env-float" style={{ top: '16%', right: '12%', animationDelay: '-1.4s' }}>
                ✨
              </span>
              <span className="env-float" style={{ bottom: '18%', left: '12%', animationDelay: '-2.2s' }}>
                💗
              </span>
              <span className="env-float" style={{ bottom: '14%', right: '10%', animationDelay: '-0.8s' }}>
                🌷
              </span>
            </div>

            {/* Two Butterflies Fly Out When Opening */}
            {stage === 'opening' && (
              <div aria-hidden="true" style={{ position: 'relative', height: 0, zIndex: 10 }}>
                <motion.div
                  initial={{ opacity: 0, x: -10, y: 20, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], x: -120, y: -120, scale: 1.15 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  style={{ position: 'absolute', left: '46%', top: 20 }}
                >
                  <PastelButterfly wingA="#FFD6E7" wingB="#B99AE8" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 10, y: 20, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], x: 120, y: -130, scale: 1.15 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  style={{ position: 'absolute', left: '46%', top: 20 }}
                >
                  <PastelButterfly wingA="#DCC6F5" wingB="#ff9fd0" />
                </motion.div>
              </div>
            )}

            <p
              style={{
                margin: '0 0 22px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 600,
                color: 'var(--deep-purple)',
              }}
            >
              Someone has something special to tell you...
            </p>

            {/* 3D Pastel Lavender Envelope with Pink Heart Wax Seal */}
            <div
              className={`envelope-3d ${stage === 'opening' ? 'open' : ''}`}
              onClick={handleOpenEnvelope}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenEnvelope();
                }
              }}
              aria-label="Open your letter envelope"
            >
              <div className="envelope-flap" />
              <div className="envelope-pocket" />
              <div className={`wax-seal-heart ${stage === 'opening' ? 'broken' : ''}`}>
                💗
              </div>
            </div>

            <div style={{ marginTop: 26, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="magic-btn"
                onClick={handleOpenEnvelope}
                disabled={stage === 'opening'}
              >
                <Sparkles size={18} />
                <span>{stage === 'opening' ? 'Opening Letter...' : 'Open Your Letter 💌'}</span>
              </button>

              {canGoBack && (
                <button type="button" className="magic-btn-soft" onClick={onGoBack}>
                  <ArrowLeft size={16} />
                  <span>Previous Section</span>
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-stationery"
            className="letter-stationery-card"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Corner Blooming Flowers */}
            <span className="stationery-corner tl" aria-hidden="true">
              🌸
            </span>
            <span className="stationery-corner tr" aria-hidden="true">
              🌷
            </span>
            <span className="stationery-corner bl" aria-hidden="true">
              🦋
            </span>
            <span className="stationery-corner br" aria-hidden="true">
              💐
            </span>

            {/* Scrollable Handwritten Letter */}
            <div className="letter-scroll-area" onScroll={handleLetterScroll}>
              {scrollSparkles.map((sp) => (
                <span
                  key={sp.id}
                  style={{
                    position: 'absolute',
                    left: `${sp.x}%`,
                    top: `${sp.y}%`,
                    pointerEvents: 'none',
                    fontSize: '1.05rem',
                    animation: 'sparkleFade 0.7s ease-out forwards',
                  }}
                  aria-hidden="true"
                >
                  ✨
                </span>
              ))}

              <div className="letter-handwritten-body">
                {LETTER_PARAGRAPHS.slice(0, visibleLines).map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38 }}
                    className={para.highlight ? 'letter-glow-line' : ''}
                  >
                    {para.text}
                  </motion.p>
                ))}
              </div>

              {visibleLines >= LETTER_PARAGRAPHS.length && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="letter-signature-block"
                >
                  <span>Forever yours,</span>
                  <strong>Your Partner in Crime 💖🎀</strong>
                </motion.div>
              )}
            </div>

            {/* Final Emotional Surprise */}
            <AnimatePresence>
              {showFinale && (
                <motion.div
                  className="letter-finale-box"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="letter-heart-stars" aria-hidden="true">
                    {HEART_STARS.map((pos, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                        transition={{ delay: idx * 0.06, duration: 0.45 }}
                        style={{
                          position: 'absolute',
                          left: `${pos.x}%`,
                          top: `${pos.y}%`,
                          transform: 'translate(-50%, -50%)',
                          fontSize: '1.15rem',
                        }}
                      >
                        ⭐
                      </motion.span>
                    ))}
                  </div>

                  <p className="letter-finale-quote">
                    “Even after a thousand silly fights, you&apos;re still my forever bestie! 💗”
                  </p>
                  <p className="letter-finale-badge">YOU + ME = FOREVER BESTIES ♾️🌷</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                justifyContent: 'center',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <button type="button" className="magic-btn" onClick={handleReplay}>
                <RotateCcw size={16} />
                <span>Replay Letter Animation</span>
              </button>
              {canGoBack && (
                <button type="button" className="magic-btn-soft" onClick={onGoBack}>
                  <ArrowLeft size={16} />
                  <span>Back to Previous Section</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
