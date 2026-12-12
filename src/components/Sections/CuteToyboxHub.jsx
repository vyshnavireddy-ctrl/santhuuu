import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { masterFeaturesConfig } from '../../config/masterFeaturesConfig';
import { universeConfig } from '../../config/universeConfig';

export default function CuteToyboxHub({ onSparkleBurst, notify }) {
  const [activeToy, setActiveToy] = useState('hug');

  // 1. Hug Machine
  const [hugging, setHugging] = useState(false);
  const [hugMsgIdx, setHugMsgIdx] = useState(0);

  // 2. Fortune Cookie
  const [cookieOpen, setCookieOpen] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState(0);

  // 3. Vending Machine
  const [vendingDrop, setVendingDrop] = useState(null);
  const [vendingAnimKey, setVendingAnimKey] = useState(0);

  // 10. Claw Machine
  const [clawPlaying, setClawPlaying] = useState(false);
  const [clawPrize, setClawPrize] = useState(null);
  const [clawMuted, setClawMuted] = useState(false);

  // 14. Magical Music Box
  const [boxOpen, setBoxOpen] = useState(false);
  const [boxPlaying, setBoxPlaying] = useState(false);
  const [boxMuted, setBoxMuted] = useState(false);
  const musicBoxAudioRef = useRef(null);

  useEffect(() => {
    if (musicBoxAudioRef.current) {
      musicBoxAudioRef.current.muted = boxMuted;
    }
  }, [boxMuted]);

  const handleSendHug = () => {
    setHugging(true);
    setHugMsgIdx((i) => (i + 1) % masterFeaturesConfig.hugMessages.length);
    onSparkleBurst?.();
    notify?.('Virtual teddy hug sent! 🧸💗', '🫂');
    setTimeout(() => setHugging(false), 900);
  };

  const handleOpenCookie = () => {
    setCookieOpen(true);
    setFortuneIdx(Math.floor(Math.random() * masterFeaturesConfig.fortunePredictions.length));
    notify?.('Fortune cookie unfolded! 🥠', '✨');
  };

  const handleVendingPress = (cat) => {
    const list = masterFeaturesConfig.vendingCategories[cat];
    const picked = list[Math.floor(Math.random() * list.length)];
    setVendingDrop({ category: cat, message: picked });
    setVendingAnimKey((k) => k + 1);
    notify?.(`Vending machine dropped a ${cat}! 🎁`, '🎀');
  };

  const playClawChime = () => {
    if (clawMuted) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch {
      // Ignore audio context errors if blocked
    }
  };

  const handlePlayClaw = () => {
    if (clawPlaying) return;
    setClawPlaying(true);
    setClawPrize(null);
    setTimeout(() => {
      const prizes = masterFeaturesConfig.clawPrizes;
      const won = prizes[Math.floor(Math.random() * prizes.length)];
      setClawPrize(won);
      setClawPlaying(false);
      playClawChime();
      onSparkleBurst?.();
      notify?.(`You caught ${won.name}!`, won.emoji);
    }, 1150);
  };

  const toggleMusicBoxPlay = async () => {
    const audio = musicBoxAudioRef.current;
    if (!audio) return;
    if (boxPlaying) {
      audio.pause();
      setBoxPlaying(false);
      return;
    }
    try {
      await audio.play();
      setBoxPlaying(true);
    } catch {
      notify?.('Tap Play again to start the music box! 🎠', '🎵');
    }
  };

  return (
    <section className="section-stage" aria-label="Santhuuu's Cute Toybox">
      <div className="section-header">
        <span className="section-pill">🧸 Interactive Toybox</span>
        <h2 className="section-title">Santhuuu’s Pastel Toybox</h2>
        <p className="section-subtitle">
          Hug a 3D teddy bear, crack fortune cookies, use the bestie vending &amp; claw machines,
          and open the spinning carousel music box!
        </p>
      </div>

      <div className="funzone-tabs-wrap">
        <div className="funzone-tabs" role="tablist" aria-label="Toybox Features">
          {[
            { id: 'hug', label: '🧸 Hug Machine' },
            { id: 'cookie', label: '🥠 Fortune Cookie' },
            { id: 'vending', label: '🎁 Vending Machine' },
            { id: 'claw', label: '🕹️ Claw Machine' },
            { id: 'musicbox', label: '🎠 Music Box' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeToy === tab.id}
              className={activeToy === tab.id ? 'magic-btn' : 'magic-btn-soft'}
              onClick={() => setActiveToy(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Hug Machine */}
      {activeToy === 'hug' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🧸 3D Teddy Hug Machine</div>
          <motion.div
            className="teddy-3d-stage"
            animate={
              hugging
                ? { scale: [1, 1.18, 1.05, 1.15, 1], rotate: [0, -6, 6, 0] }
                : { y: [0, -6, 0] }
            }
            transition={{ duration: hugging ? 0.85 : 3.5, repeat: hugging ? 0 : Infinity }}
          >
            <div className="teddy-bear-css" aria-hidden="true">
              <span className="teddy-ear left" />
              <span className="teddy-ear right" />
              <div className="teddy-head">
                <span className="teddy-eye left" />
                <span className="teddy-eye right" />
                <span className="teddy-snout" />
              </div>
              <div className="teddy-body">
                <span className="teddy-heart">💗</span>
              </div>
            </div>
          </motion.div>

          <p className="toy-message-pill">
            {masterFeaturesConfig.hugMessages[hugMsgIdx]}
          </p>

          <button type="button" className="magic-btn" onClick={handleSendHug}>
            <Sparkles size={17} />
            <span>SEND A HUG 🫂</span>
          </button>
        </div>
      )}

      {/* 2. Bestie Fortune Cookie */}
      {activeToy === 'cookie' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🥠 Bestie Fortune Cookie</div>
          <motion.button
            type="button"
            className="fortune-cookie-3d-btn"
            onClick={handleOpenCookie}
            animate={cookieOpen ? { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] } : undefined}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open fortune cookie"
          >
            🥠
          </motion.button>

          <AnimatePresence mode="wait">
            {cookieOpen ? (
              <motion.div
                key={fortuneIdx}
                initial={{ opacity: 0, scaleY: 0.4, y: -10 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="fortune-paper-strip"
              >
                {masterFeaturesConfig.fortunePredictions[fortuneIdx]}
              </motion.div>
            ) : (
              <p className="toy-message-pill">
                Tap the pastel fortune cookie to unfold a funny friendship prediction! ✨
              </p>
            )}
          </AnimatePresence>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="magic-btn" onClick={handleOpenCookie}>
              <span>{cookieOpen ? 'Crack Another Cookie 🥠' : 'Open Fortune Cookie ✨'}</span>
            </button>
            {cookieOpen && (
              <button
                type="button"
                className="magic-btn-soft"
                onClick={() => setCookieOpen(false)}
              >
                <RotateCcw size={15} />
                <span>Replay</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. Bestie Vending Machine */}
      {activeToy === 'vending' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🎁 Pastel 3D Vending Machine</div>
          <div className="vending-machine-3d">
            <div className="vending-glass-window">
              <span>🎀</span>
              <span>🧸</span>
              <span>💖</span>
              <span>🌸</span>
              <span>🍓</span>
              <span>⭐</span>
            </div>
            <div className="vending-buttons-grid">
              {Object.keys(masterFeaturesConfig.vendingCategories).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="magic-btn-soft"
                  style={{ fontSize: '0.82rem', padding: '7px 12px' }}
                  onClick={() => handleVendingPress(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="vending-tray">
              {vendingDrop ? (
                <motion.div
                  key={vendingAnimKey}
                  initial={{ y: -28, opacity: 0, scale: 0.7 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)' }}
                >
                  🎁 <strong>{vendingDrop.category}:</strong> {vendingDrop.message}
                </motion.div>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.86rem' }}>
                  Press any category button above to drop a surprise!
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 10. Surprise Claw Machine */}
      {activeToy === 'claw' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🕹️ Surprise Claw Machine</div>

          <div className="claw-machine-cabinet">
            <motion.div
              className="claw-arm"
              animate={
                clawPlaying
                  ? { x: [-40, 40, 0], y: [0, 56, 0] }
                  : { x: 0, y: 0 }
              }
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            >
              🦾
            </motion.div>

            <div className="claw-plush-pit">
              {masterFeaturesConfig.clawPrizes.map((p, i) => (
                <span key={i} className="claw-plush-item">
                  {p.emoji}
                </span>
              ))}
            </div>
          </div>

          {clawPrize && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="toy-message-pill"
            >
              {clawPrize.emoji} <strong>{clawPrize.name}:</strong> {clawPrize.message}
            </motion.div>
          )}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="magic-btn"
              onClick={handlePlayClaw}
              disabled={clawPlaying}
            >
              <span>{clawPlaying ? 'Grabbing Prize... 🦾' : 'PLAY CLAW MACHINE 🎮'}</span>
            </button>
            <button
              type="button"
              className="magic-btn-soft"
              onClick={() => setClawMuted((m) => !m)}
            >
              {clawMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{clawMuted ? 'Sound Off' : 'Sound On'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 14. Magical Music Box */}
      {activeToy === 'musicbox' && (
        <div className="clay-card toy-card-center">
          <audio
            ref={musicBoxAudioRef}
            src={universeConfig.music.audioSrc}
            loop
            preload="none"
            onEnded={() => setBoxPlaying(false)}
          />
          <div className="section-pill">🎠 Magical Music Box</div>

          <div className={`music-box-3d ${boxOpen ? 'open' : ''}`}>
            <div className="music-box-lid">✨ Santhuuu’s Music Box ✨</div>
            <div className={`carousel-stage ${boxOpen ? 'spinning' : ''}`}>
              <span>🦄</span>
              <span>🧸</span>
              <span>🦋</span>
              <span>🌸</span>
            </div>
          </div>

          <p className="toy-message-pill">
            {boxOpen
              ? '💖 "Like this little music box, our friendship plays the sweetest melody in my heart!" 🎶'
              : 'Open the pastel music box lid to spin the friendship carousel! ✨'}
          </p>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="magic-btn"
              onClick={() => setBoxOpen((o) => !o)}
            >
              <span>{boxOpen ? 'Close Lid 🎠' : 'Open Music Box ✨'}</span>
            </button>
            <button type="button" className="magic-btn-soft" onClick={toggleMusicBoxPlay}>
              {boxPlaying ? <Pause size={16} /> : <Play size={16} />}
              <span>{boxPlaying ? 'Pause Melody' : 'Play Melody'}</span>
            </button>
            <button
              type="button"
              className="magic-btn-soft"
              onClick={() => setBoxMuted((m) => !m)}
            >
              {boxMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{boxMuted ? 'Muted' : 'Unmuted'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
