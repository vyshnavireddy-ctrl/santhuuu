import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { masterFeaturesConfig } from '../../config/masterFeaturesConfig';

const STICKER_PALETTE = ['💖', '🌸', '🦋', '⭐', '🧸', '😊', '🎀', '🍓'];

export default function LoveMoodsHub({ onSparkleBurst, notify }) {
  const [activeTab, setActiveTab] = useState('mailbox');

  // 4. Love Mailbox
  const [openedEnv, setOpenedEnv] = useState(null);

  // 5. Friendship Wishing Well
  const [wellRipple, setWellRipple] = useState(false);
  const [wellWish, setWellWish] = useState(null);

  // 6. Mood Clouds
  const [activeCloud, setActiveCloud] = useState(masterFeaturesConfig.moodClouds[0]);

  // 8. Bestie Compatibility Test (8 questions)
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState(null);
  const [compatScore, setCompatScore] = useState(0);
  const [testDone, setTestDone] = useState(false);

  // 9. Bestie Sticker Studio
  const [stickers, setStickers] = useState([
    { id: 1, symbol: '🧸', x: 35, y: 45 },
    { id: 2, symbol: '💖', x: 65, y: 42 },
  ]);
  const [studioCaption, setStudioCaption] = useState('Santhuuu & Bestie Scrapbook 🎀');
  const [studioResetKey, setStudioResetKey] = useState(0);

  const handleDropWellStar = () => {
    setWellRipple(true);
    const list = masterFeaturesConfig.wishingWellMessages;
    setWellWish(list[Math.floor(Math.random() * list.length)]);
    onSparkleBurst?.();
    notify?.('You dropped a glowing star into the wishing well! 🌟', '💧');
    setTimeout(() => setWellRipple(false), 900);
  };

  const questions = masterFeaturesConfig.compatibilityTest.questions;
  const currentQ = questions[qIdx];

  const handlePickCompat = (idx) => {
    if (pickedOpt !== null) return;
    setPickedOpt(idx);
    if (idx === currentQ.bestIndex) {
      setCompatScore((s) => s + 1);
    }
  };

  const handleNextCompat = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setPickedOpt(null);
    } else {
      setTestDone(true);
      onSparkleBurst?.();
    }
  };

  const restartCompat = () => {
    setQIdx(0);
    setPickedOpt(null);
    setCompatScore(0);
    setTestDone(false);
  };

  const compatTier =
    masterFeaturesConfig.compatibilityTest.tiers.find((t) => compatScore >= t.min) ||
    masterFeaturesConfig.compatibilityTest.tiers[2];

  const addSticker = (symbol) => {
    const newItem = {
      id: Date.now() + Math.random(),
      symbol,
      x: 20 + Math.random() * 60,
      y: 22 + Math.random() * 56,
    };
    setStickers((prev) => [...prev.slice(-17), newItem]);
  };

  const removeSticker = (id) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const resetStudio = () => {
    setStickers([]);
    setStudioCaption('Santhuuu & Bestie Scrapbook 🎀');
    setStudioResetKey((k) => k + 1);
  };

  return (
    <section className="section-stage" aria-label="Love, Moods & Scrapbook Studio">
      <div className="section-header">
        <span className="section-pill">💌 Love, Moods &amp; Fun</span>
        <h2 className="section-title">Love Mailbox, Moods &amp; Studio</h2>
        <p className="section-subtitle">
          Open colourful mailbox letters, drop stars in the wishing well, tap mood clouds, laugh at
          our fight history, take the compatibility test, or design stickers!
        </p>
      </div>

      <div className="funzone-tabs-wrap">
        <div className="funzone-tabs" role="tablist" aria-label="Love and Moods Features">
          {[
            { id: 'mailbox', label: '💌 Love Mailbox' },
            { id: 'well', label: '🌸 Wishing Well' },
            { id: 'clouds', label: '☁️ Mood Clouds' },
            { id: 'fights', label: '😂 Fight History' },
            { id: 'compat', label: '💗 Compatibility Test' },
            { id: 'studio', label: '🎀 Sticker Studio' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? 'magic-btn' : 'magic-btn-soft'}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Love Mailbox */}
      {activeTab === 'mailbox' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">💌 Pastel Love Mailbox</div>
          <AnimatePresence mode="wait">
            {!openedEnv ? (
              <motion.div
                key="mailbox-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ width: '100%' }}
              >
                <div style={{ fontSize: '2.7rem', marginBottom: 10 }}>📮💗</div>
                <p style={{ margin: '0 0 18px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  Tap any colourful envelope inside the mailbox to unfold its letter!
                </p>
                <div className="mailbox-envelopes-grid">
                  {masterFeaturesConfig.mailboxEnvelopes.map((env) => (
                    <motion.button
                      key={env.id}
                      type="button"
                      className="mailbox-env-btn"
                      style={{ background: env.color }}
                      whileHover={{ y: -4, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setOpenedEnv(env)}
                    >
                      <span style={{ fontSize: '1.7rem' }}>✉️</span>
                      <span>{env.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="opened-env-letter"
                initial={{ opacity: 0, scaleY: 0.85, y: 12 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ maxWidth: 480, width: '100%' }}
              >
                <div
                  style={{
                    padding: 24,
                    borderRadius: 22,
                    background: 'linear-gradient(155deg, #fff9fc, #f4ecff)',
                    border: '2px solid #ffffff',
                    boxShadow: 'var(--shadow-soft)',
                    marginBottom: 18,
                  }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>💌💗✨</div>
                  <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', color: 'var(--pink-deep)' }}>
                    {openedEnv.title}
                  </h3>
                  <p style={{ margin: 0, fontWeight: 600, lineHeight: 1.6 }}>{openedEnv.message}</p>
                </div>
                <button type="button" className="magic-btn-soft" onClick={() => setOpenedEnv(null)}>
                  <ArrowLeft size={16} />
                  <span>Back to Mailbox</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 5. Friendship Wishing Well */}
      {activeTab === 'well' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🌸 Friendship Wishing Well</div>
          <div className={`wishing-well-scene ${wellRipple ? 'rippling' : ''}`}>
            <span className="well-firefly" style={{ top: '18%', left: '16%' }} aria-hidden="true" />
            <span className="well-firefly" style={{ top: '26%', right: '18%', animationDelay: '-1.4s' }} aria-hidden="true" />
            <div className="well-roof">🌸 🌷 🌸</div>
            <div className="well-water-basin">
              <span className="well-ripple-ring" />
              <span style={{ fontSize: '1.5rem', zIndex: 2 }}>🌟</span>
            </div>
          </div>

          {wellWish && (
            <motion.p
              key={wellWish}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="toy-message-pill"
            >
              {wellWish}
            </motion.p>
          )}

          <button type="button" className="magic-btn" onClick={handleDropWellStar}>
            <Sparkles size={17} />
            <span>Drop a Glowing Star 🌟</span>
          </button>
        </div>
      )}

      {/* 6. Mood Clouds */}
      {activeTab === 'clouds' && (
        <div className="clay-card toy-card-center" style={{ maxWidth: 760 }}>
          <div className="section-pill">☁️ Cute Mood Clouds</div>
          <div className="mood-clouds-row">
            {masterFeaturesConfig.moodClouds.map((c) => (
              <motion.button
                key={c.id}
                type="button"
                className={`mood-cloud-btn ${activeCloud?.id === c.id ? 'active' : ''}`}
                style={{ background: c.tint }}
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCloud(c)}
              >
                <span style={{ fontSize: '1.65rem' }}>{c.face}</span>
                <span>{c.label}</span>
              </motion.button>
            ))}
          </div>

          {activeCloud && (
            <motion.div
              key={activeCloud.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="toy-message-pill"
              style={{ maxWidth: 540 }}
            >
              {activeCloud.face} {activeCloud.message}
            </motion.div>
          )}
        </div>
      )}

      {/* 7. Our Fight History */}
      {activeTab === 'fights' && (
        <div className="clay-card" style={{ padding: 26, maxWidth: 880, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div className="section-pill">😂 Funny Friendship Timeline</div>
            <h3 style={{ margin: '4px 0', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
              {masterFeaturesConfig.fightHistory.title}
            </h3>
          </div>

          <div className="fight-timeline-grid">
            {masterFeaturesConfig.fightHistory.cards.map((card) => (
              <motion.div
                key={card.id}
                className="fight-card"
                whileHover={{ y: -4 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span className="section-pill" style={{ marginBottom: 0, fontSize: '0.72rem' }}>
                    {card.badge}
                  </span>
                  <span style={{ fontSize: '1.5rem' }}>{card.sticker}</span>
                </div>
                <h4 style={{ margin: '4px 0 8px', fontFamily: 'var(--font-display)', color: 'var(--deep-purple)' }}>
                  {card.title}
                </h4>
                <div className="comic-speech-bubble">{card.speech}</div>
                <p style={{ margin: '8px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  {card.note}
                </p>
              </motion.div>
            ))}
          </div>

          <p
            style={{
              marginTop: 22,
              marginBottom: 0,
              textAlign: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 700,
              color: 'var(--pink-deep)',
            }}
          >
            {masterFeaturesConfig.fightHistory.ending}
          </p>
        </div>
      )}

      {/* 8. Bestie Compatibility Test */}
      {activeTab === 'compat' && (
        <div className="clay-card" style={{ padding: 28, maxWidth: 660, margin: '0 auto' }}>
          <div className="quiz-progress-track" aria-hidden="true">
            <div
              className="quiz-progress-fill"
              style={{ width: `${((qIdx + (testDone ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>

          {!testDone ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem', color: 'var(--deep-purple)', marginBottom: 12 }}>
                <span>Question {qIdx + 1} of {questions.length}</span>
                <span>Score: {compatScore} 💗</span>
              </div>
              <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                {currentQ.question}
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {currentQ.options.map((opt, idx) => {
                  const isPicked = pickedOpt === idx;
                  const isBest = idx === currentQ.bestIndex;
                  let cls = '';
                  if (pickedOpt !== null) {
                    if (isBest) cls = 'selected-correct';
                    else if (isPicked) cls = 'selected-wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={pickedOpt !== null}
                      className={`quiz-option-btn ${cls}`}
                      onClick={() => handlePickCompat(idx)}
                    >
                      <span className="quiz-option-badge">{String.fromCharCode(65 + idx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {pickedOpt !== null && (
                <div style={{ marginTop: 16, textAlign: 'right' }}>
                  <button type="button" className="magic-btn" onClick={handleNextCompat}>
                    {qIdx + 1 < questions.length ? 'Next Question ➜' : 'See Compatibility 🎉'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div className="section-pill">{compatTier.badge}</div>
              <h3 style={{ margin: '8px 0', fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
                {compatScore} / {questions.length} Match!
              </h3>
              <p style={{ margin: '0 0 20px', fontWeight: 600, color: 'var(--text-muted)' }}>
                {compatTier.text}
              </p>
              <button type="button" className="magic-btn" onClick={restartCompat}>
                <RotateCcw size={16} />
                <span>Replay Test</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 9. Bestie Sticker Studio */}
      {activeTab === 'studio' && (
        <div className="clay-card" style={{ padding: 24, maxWidth: 740, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <span className="section-pill" style={{ marginBottom: 0 }}>🎀 Drag Stickers &amp; Tap to Remove</span>
            <button type="button" className="magic-btn-soft" onClick={resetStudio}>
              <RotateCcw size={15} />
              <span>Reset Canvas</span>
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 14 }}>
            {STICKER_PALETTE.map((sym) => (
              <button
                key={sym}
                type="button"
                className="magic-btn-soft"
                style={{ minHeight: 38, padding: '5px 12px', fontSize: '1.25rem' }}
                onClick={() => addSticker(sym)}
                aria-label={`Add ${sym} sticker`}
              >
                {sym}
              </button>
            ))}
          </div>

          <div className="sticker-canvas" key={studioResetKey}>
            {stickers.map((st) => (
              <motion.div
                key={st.id}
                drag
                dragMomentum={false}
                className="studio-sticker-item"
                style={{ left: `${st.x}%`, top: `${st.y}%` }}
                whileHover={{ scale: 1.15 }}
                whileDrag={{ scale: 1.25 }}
              >
                <span>{st.symbol}</span>
                <button
                  type="button"
                  className="sticker-remove-dot"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSticker(st.id);
                  }}
                  aria-label="Remove sticker"
                >
                  <Trash2 size={10} />
                </button>
              </motion.div>
            ))}

            <div className="sticker-caption-bar">
              <input
                type="text"
                value={studioCaption}
                onChange={(e) => setStudioCaption(e.target.value)}
                aria-label="Scrapbook caption"
                className="studio-caption-input"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
