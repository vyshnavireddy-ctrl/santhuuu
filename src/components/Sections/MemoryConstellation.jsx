import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles, X, ZoomOut } from 'lucide-react';
import { constellationConfig } from '../../config/constellationMemories';
import { PastelButterfly, VolumetricCloud } from '../Atmosphere/MagicalBackdrop';

const AMBIENT_SKY_STARS = Array.from({ length: 38 }, (_, idx) => ({
  id: idx,
  left: `${((idx * 29 + 7) % 96) + 2}%`,
  top: `${((idx * 19 + 11) % 90) + 4}%`,
  size: (idx % 3) + 2,
  duration: `${2.2 + (idx % 5) * 0.7}s`,
  delay: `${(idx % 6) * 0.35}s`,
}));

const FLOATING_HEARTS = [
  { left: '14%', bottom: '12%', delay: '0s', symbol: '💗' },
  { left: '34%', bottom: '18%', delay: '-1.5s', symbol: '💜' },
  { left: '66%', bottom: '14%', delay: '-2.8s', symbol: '💕' },
  { left: '84%', bottom: '20%', delay: '-0.9s', symbol: '💖' },
];

function MoonuCharacter({ quote, bounceKey }) {
  return (
    <div className="moonu-container">
      <motion.div
        key={bounceKey}
        className="moonu-avatar"
        animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <svg width="64" height="64" viewBox="0 0 72 72">
          <defs>
            <radialGradient id="moonuGlow" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fffbe0" />
              <stop offset="70%" stopColor="#ffe89e" />
              <stop offset="100%" stopColor="#f7c873" />
            </radialGradient>
          </defs>
          <circle cx="36" cy="36" r="28" fill="rgba(255, 232, 158, 0.25)" />
          <path
            d="M44 12 C26 12 14 26 14 40 C14 54 27 62 42 58 C31 55 26 44 28 33 C30 22 36 15 44 12 Z"
            fill="url(#moonuGlow)"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          {/* Cute blinking eyes + rosy cheek + smile */}
          <ellipse className="moonu-eye" cx="25" cy="35" rx="2" ry="2.4" fill="#6b4984" />
          <circle cx="29" cy="40" r="2.6" fill="#ff9ec7" opacity="0.7" />
          <path
            d="M23 41 Q26 44 29 41"
            fill="none"
            stroke="#6b4984"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quote}
          className="moonu-speech-bubble"
          initial={{ opacity: 0, y: 6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
        >
          {quote}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function MemoryConstellation({ onSparkleBurst, notify }) {
  const { title, subtitle, stars, moonuQuotes, finaleHeadline, finaleSubline } =
    constellationConfig;

  const [discoveredOrder, setDiscoveredOrder] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [moonuQuoteIndex, setMoonuQuoteIndex] = useState(0);
  const [starSparkleId, setStarSparkleId] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [canParallax, setCanParallax] = useState(false);

  const discoveredSet = useMemo(() => new Set(discoveredOrder), [discoveredOrder]);
  const allDiscovered = discoveredOrder.length === stars.length;
  const activeStar = activeIndex !== null ? stars[activeIndex] : null;

  useEffect(() => {
    const q = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanParallax(q.matches && !m.matches);
    sync();
    q.addEventListener('change', sync);
    m.addEventListener('change', sync);
    return () => {
      q.removeEventListener('change', sync);
      m.removeEventListener('change', sync);
    };
  }, []);

  // Full heart constellation outline
  const fullHeartPoints = useMemo(() => {
    const coords = stars.map((s) => `${s.x},${s.y}`);
    if (stars.length > 0) coords.push(`${stars[0].x},${stars[0].y}`);
    return coords.join(' ');
  }, [stars]);

  // Animated glowing connection between discovered stars
  const discoveredPoints = useMemo(() => {
    return discoveredOrder
      .map((id) => stars.find((s) => s.id === id))
      .filter(Boolean)
      .map((s) => `${s.x},${s.y}`)
      .join(' ');
  }, [discoveredOrder, stars]);

  const handleStarClick = (idx) => {
    const star = stars[idx];
    const isNew = !discoveredSet.has(star.id);

    setActiveIndex(idx);
    setStarSparkleId(star.id);
    setTimeout(() => setStarSparkleId(null), 850);

    // Moonu says a different cute sentence on every click
    setMoonuQuoteIndex((prev) => (prev + 1) % moonuQuotes.length);

    if (isNew) {
      const nextOrder = [...discoveredOrder, star.id];
      setDiscoveredOrder(nextOrder);

      if (nextOrder.length === stars.length) {
        onSparkleBurst?.();
        notify?.('All 10 stars connected! Giant Heart Constellation unlocked! 💗', '🌙');
      } else {
        notify?.(`Memory discovered (${nextOrder.length}/${stars.length})! ✨`, star.emoji);
      }
    }
  };

  const handleReset = () => {
    setDiscoveredOrder([]);
    setActiveIndex(null);
    setMoonuQuoteIndex(0);
    notify?.('Galaxy reset! Tap the stars to rediscover your memories 🌙', '✨');
  };

  const handleSkyMove = (e) => {
    if (!canParallax || activeStar) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  // Smooth zoom toward clicked star
  const stageZoomStyle = activeStar
    ? {
        transform: `scale(1.22) translate3d(${(50 - activeStar.x) * 0.32}%, ${(50 - activeStar.y) * 0.32}%, 0)`,
      }
    : canParallax
      ? {
          transform: `translate3d(${parallax.x * -8}px, ${parallax.y * -6}px, 0)`,
        }
      : undefined;

  return (
    <section className="section-stage" aria-label="Our Little Universe Memory Constellation">
      <div className="section-header">
        <span className="section-pill">🌙 Our Little Universe</span>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>

      {/* Moonu + Collection Counter Bar */}
      <div className="glass-card universe-hud-bar">
        <MoonuCharacter
          quote={
            discoveredOrder.length === 0
              ? 'Moonu says: Tap any glowing star to begin, Santhuuu! 🌙💕'
              : moonuQuotes[moonuQuoteIndex]
          }
          bounceKey={moonuQuoteIndex}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="section-pill" style={{ marginBottom: 0 }}>
            <Sparkles size={14} />
            <span>
              Memories discovered: {discoveredOrder.length}/{stars.length}
            </span>
          </span>

          {activeStar && (
            <button
              type="button"
              className="magic-btn-soft"
              style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setActiveIndex(null)}
            >
              <ZoomOut size={14} />
              <span>Zoom Out</span>
            </button>
          )}

          {discoveredOrder.length > 0 && (
            <button
              type="button"
              className="magic-btn-soft"
              style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={handleReset}
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* 3D Galaxy Stage */}
      <div
        className={`constellation-sky universe-galaxy-stage ${allDiscovered ? 'finale-glow' : ''}`}
        onPointerMove={handleSkyMove}
        onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      >
        <div className="galaxy-zoom-layer" style={stageZoomStyle}>
          {/* Tiny Pastel Planets */}
          <div className="galaxy-planet planet-lavender" aria-hidden="true">
            <span className="planet-ring" />
          </div>
          <div className="galaxy-planet planet-blue" aria-hidden="true" />

          {/* Soft Galaxy Clouds */}
          <VolumetricCloud
            style={{ top: '8%', left: '5%', width: 112, opacity: 0.2 }}
          />
          <VolumetricCloud
            style={{ bottom: '10%', right: '6%', width: 120, opacity: 0.18, animationDelay: '-5s' }}
          />

          {/* Twinkling Stars at Different Speeds */}
          {AMBIENT_SKY_STARS.map((st) => (
            <span
              key={st.id}
              style={{
                position: 'absolute',
                left: st.left,
                top: st.top,
                width: st.size,
                height: st.size,
                borderRadius: '50%',
                background: '#fff7d6',
                boxShadow: '0 0 8px rgba(255, 245, 200, 0.85)',
                animation: `twinkle ${st.duration} ease-in-out infinite ${st.delay}`,
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />
          ))}

          {/* Shooting Stars (Extra active during Grand Finale) */}
          <span className="shooting-star" style={{ top: '14%', left: '10%' }} aria-hidden="true" />
          <span
            className="shooting-star"
            style={{ top: '26%', left: '44%', animationDelay: '2.6s' }}
            aria-hidden="true"
          />
          {allDiscovered && (
            <span
              className="shooting-star"
              style={{ top: '42%', left: '20%', animationDelay: '1.1s' }}
              aria-hidden="true"
            />
          )}

          {/* Gentle Butterflies & Floating Heart Particles */}
          <div
            className="bg-butterfly"
            style={{ top: '20%', left: '14%', opacity: 0.85, pointerEvents: 'none' }}
            aria-hidden="true"
          >
            <PastelButterfly wingA="#FFD6E7" wingB="#B99AE8" />
          </div>
          <div
            className="bg-butterfly"
            style={{ top: '62%', right: '14%', opacity: 0.85, animationDelay: '-4s', pointerEvents: 'none' }}
            aria-hidden="true"
          >
            <PastelButterfly wingA="#D8EDFF" wingB="#ff9fd0" />
          </div>

          {FLOATING_HEARTS.map((fh, idx) => (
            <span
              key={idx}
              className="galaxy-floating-heart"
              style={{ left: fh.left, bottom: fh.bottom, animationDelay: fh.delay }}
              aria-hidden="true"
            >
              {fh.symbol}
            </span>
          ))}

          {/* SVG Heart Constellation Guide + Discovered Connections */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 2,
            }}
            aria-hidden="true"
          >
            {/* Subtle background heart guide */}
            <polyline
              points={fullHeartPoints}
              fill={allDiscovered ? 'rgba(255, 214, 231, 0.14)' : 'rgba(255, 214, 231, 0.04)'}
              stroke={allDiscovered ? '#ff9fd0' : 'rgba(220, 198, 245, 0.34)'}
              strokeWidth={allDiscovered ? '0.95' : '0.45'}
              strokeDasharray={allDiscovered ? 'none' : '1.8 1.8'}
            />

            {/* Animated glowing connection between discovered stars */}
            {discoveredOrder.length > 1 && (
              <motion.polyline
                points={allDiscovered ? fullHeartPoints : discoveredPoints}
                fill="none"
                stroke="#ffe699"
                strokeWidth="0.78"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.6, opacity: 0.7 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              />
            )}
          </svg>

          {/* 10 Clickable Memory Stars */}
          {stars.map((star, idx) => {
            const isDiscovered = discoveredSet.has(star.id);
            const isActive = idx === activeIndex;
            const isSparkling = starSparkleId === star.id;

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(idx)}
                className={`constellation-star-btn ${isDiscovered ? 'discovered' : ''} ${isActive ? 'active' : ''}`}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                whileHover={{ scale: 1.24 }}
                whileTap={{ scale: 0.92 }}
                aria-label={`Discover memory star ${idx + 1}: ${star.title}`}
              >
                <span>{star.emoji}</span>
                {isSparkling && (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 1 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 0.75 }}
                    style={{
                      position: 'absolute',
                      inset: -4,
                      borderRadius: '50%',
                      border: '2px solid #ffe699',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating Glass Memory Card */}
      <AnimatePresence mode="wait">
        {activeStar && (
          <motion.div
            key={activeStar.id}
            className="clay-card"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            style={{
              marginTop: 20,
              padding: '24px 26px',
              maxWidth: 660,
              marginInline: 'auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                marginBottom: 10,
                flexWrap: 'wrap',
              }}
            >
              <span className="section-pill" style={{ marginBottom: 0 }}>
                {activeStar.emoji} Star #{activeIndex + 1} · {activeStar.stickers?.join(' ')}
              </span>
              <button
                type="button"
                className="os-ctrl-btn close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close memory card"
              >
                <X size={15} />
              </button>
            </div>

            {activeStar.photo && (
              <div
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  marginBottom: 14,
                  border: '3px solid #ffffff',
                  boxShadow: '0 10px 22px rgba(118, 85, 141, 0.16)',
                }}
              >
                <img
                  src={activeStar.photo}
                  alt={activeStar.title}
                  loading="lazy"
                  style={{ width: '100%', maxHeight: 260, objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}

            <h3
              style={{
                margin: '4px 0 8px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                color: 'var(--deep-purple)',
              }}
            >
              {activeStar.title}
            </h3>

            <p style={{ margin: '0 0 18px', fontWeight: 500, lineHeight: 1.62 }}>
              {activeStar.message}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="magic-btn-soft"
                onClick={() => handleStarClick((activeIndex - 1 + stars.length) % stars.length)}
              >
                <ChevronLeft size={16} />
                <span>Previous Star</span>
              </button>
              <button
                type="button"
                className="magic-btn-soft"
                onClick={() => handleStarClick((activeIndex + 1) % stars.length)}
              >
                <span>Next Star</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10/10 Grand Finale Celebration Card */}
      <AnimatePresence>
        {allDiscovered && (
          <motion.div
            className="clay-card"
            initial={{ opacity: 0, scale: 0.9, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              marginTop: 22,
              padding: '30px 24px',
              maxWidth: 680,
              marginInline: 'auto',
              textAlign: 'center',
            }}
          >
            <div className="section-pill">🌟 10 / 10 Heart Constellation Complete</div>
            <h3
              style={{
                margin: '6px 0 10px',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 3vw, 1.85rem)',
                color: 'var(--pink-deep)',
              }}
            >
              {finaleHeadline}
            </h3>
            <p
              style={{
                margin: '0 0 18px',
                fontFamily: 'var(--font-hand)',
                fontSize: '1.7rem',
                fontWeight: 700,
                color: 'var(--deep-purple)',
              }}
            >
              {finaleSubline}
            </p>
            <button type="button" className="magic-btn" onClick={() => onSparkleBurst?.()}>
              <Sparkles size={17} />
              <span>Celebrate Again ✨</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
