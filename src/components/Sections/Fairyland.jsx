import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Droplets, Moon, RotateCcw, Sparkles, Sun, X } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';
import { PastelButterfly, VolumetricCloud } from '../Atmosphere/MagicalBackdrop';

const HEART_POSITIONS = [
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

const FIREFLIES = [
  { top: '26%', left: '14%', delay: '0s' },
  { top: '42%', left: '78%', delay: '-1.2s' },
  { top: '66%', left: '34%', delay: '-2.1s' },
  { top: '36%', left: '54%', delay: '-0.7s' },
  { top: '72%', left: '66%', delay: '-2.8s' },
  { top: '22%', left: '86%', delay: '-1.6s' },
];

function Cute3DFlower({ petalColor, petalHighlight, centerColor, isBloomed, isNight }) {
  return (
    <div className={`bloom-flower-3d ${isBloomed ? 'bloomed' : 'bud'} ${isNight ? 'night-glow' : ''}`}>
      <svg viewBox="0 0 80 96" width="64" height="76" aria-hidden="true">
        <defs>
          <radialGradient id={`petal-${petalColor.replace('#', '')}`} cx="35%" cy="25%" r="75%">
            <stop offset="0%" stopColor={petalHighlight || '#ffffff'} />
            <stop offset="55%" stopColor={petalColor} />
            <stop offset="100%" stopColor="#9d77cf" stopOpacity="0.88" />
          </radialGradient>
        </defs>

        {/* Stem & Cute Leaves */}
        <path
          d="M40 90 Q38 68 40 44"
          fill="none"
          stroke="#72b98e"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="30"
          cy="72"
          rx="9"
          ry="4.5"
          fill="#8ad4a5"
          transform="rotate(-24 30 72)"
        />
        <ellipse
          cx="50"
          cy="66"
          rx="9"
          ry="4.5"
          fill="#7bc797"
          transform="rotate(24 50 66)"
        />

        {/* Closed Bud vs Blooming 3D Cartoon Petals */}
        {!isBloomed ? (
          <g className="flower-bud-head">
            <path
              d="M40 24 C30 32, 30 48, 40 50 C50 48, 50 32, 40 24 Z"
              fill={petalColor}
              stroke="#ffffff"
              strokeWidth="1.6"
            />
            <path d="M33 46 Q40 53 47 46" fill="none" stroke="#68ad84" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ) : (
          <g className="flower-bloom-head">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="40"
                cy="21"
                rx="10.5"
                ry="16"
                fill={`url(#petal-${petalColor.replace('#', '')})`}
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="1.2"
                transform={`rotate(${deg} 40 38)`}
              />
            ))}
            <circle cx="40" cy="38" r="11" fill={centerColor} stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="36.5" cy="34.5" r="2.8" fill="#ffffff" opacity="0.88" />
          </g>
        )}
      </svg>
    </div>
  );
}

function TinyBee({ style }) {
  return (
    <div className="garden-bee" style={style} aria-hidden="true">
      <svg width="28" height="24" viewBox="0 0 32 28">
        <ellipse cx="14" cy="8" rx="5" ry="6" fill="rgba(255,255,255,0.88)" />
        <ellipse cx="20" cy="8" rx="5" ry="6" fill="rgba(255,255,255,0.88)" />
        <ellipse cx="16" cy="16" rx="9" ry="6.5" fill="#ffe074" stroke="#6b4a7c" strokeWidth="1.4" />
        <line x1="13" y1="10.5" x2="13" y2="21.5" stroke="#6b4a7c" strokeWidth="2.2" />
        <line x1="18" y1="10.5" x2="18" y2="21.5" stroke="#6b4a7c" strokeWidth="2.2" />
        <circle cx="22" cy="15" r="1.1" fill="#4a325f" />
      </svg>
    </div>
  );
}

export default function Fairyland({ onNavigate, onSparkleBurst, notify }) {
  const { fairyland, friendName } = universeConfig;
  const flowers = fairyland.flowers;

  const [bloomedIds, setBloomedIds] = useState(() => new Set());
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [isNight, setIsNight] = useState(false);
  const [isWatering, setIsWatering] = useState(false);
  const [floatingPetals, setFloatingPetals] = useState([]);
  const [showHeartFinale, setShowHeartFinale] = useState(false);
  const [butterflyTargetA, setButterflyTargetA] = useState(0);
  const [butterflyTargetB, setButterflyTargetB] = useState(4);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const q = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanTilt(q.matches && !m.matches);
    sync();
    q.addEventListener('change', sync);
    m.addEventListener('change', sync);
    return () => {
      q.removeEventListener('change', sync);
      m.removeEventListener('change', sync);
    };
  }, []);

  // Butterflies fly naturally and land on flowers periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setButterflyTargetA(Math.floor(Math.random() * flowers.length));
      setButterflyTargetB(Math.floor(Math.random() * flowers.length));
    }, 3200);
    return () => clearInterval(interval);
  }, [flowers.length]);

  const spawnFloatingPetals = (flower) => {
    const batch = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      left: flower.left,
      top: flower.top,
      color: flower.petalColor,
      dx: (Math.random() - 0.5) * 90,
      dy: -40 - Math.random() * 55,
    }));
    setFloatingPetals((prev) => [...prev.slice(-14), ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setFloatingPetals((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1500);
  };

  const triggerFinaleIfComplete = (nextSet) => {
    if (nextSet.size === flowers.length && !showHeartFinale) {
      setTimeout(() => {
        setShowHeartFinale(true);
        onSparkleBurst?.();
        notify?.(fairyland.completionMessage, '🌸');
      }, 450);
    }
  };

  const handleFlowerClick = (flower) => {
    const wasBloomed = bloomedIds.has(flower.id);
    const nextSet = new Set(bloomedIds);
    nextSet.add(flower.id);
    setBloomedIds(nextSet);
    setSelectedFlower(flower);
    spawnFloatingPetals(flower);

    if (!wasBloomed) {
      notify?.(`${flower.name} bloomed (${nextSet.size}/${flowers.length})!`, '🌸');
      triggerFinaleIfComplete(nextSet);
    } else {
      notify?.(`${flower.name} sent a sweet reminder to ${friendName}!`, '💗');
    }
  };

  const handleWateringCan = () => {
    if (isWatering) return;
    const unbloomed = flowers.filter((f) => !bloomedIds.has(f.id));
    if (unbloomed.length === 0) {
      onSparkleBurst?.();
      notify?.('All 10 flowers are already in full bloom! 🌸', '💧');
      return;
    }

    setIsWatering(true);
    const batch = unbloomed.slice(0, 3);
    setTimeout(() => {
      const nextSet = new Set(bloomedIds);
      batch.forEach((f) => {
        nextSet.add(f.id);
        spawnFloatingPetals(f);
      });
      setBloomedIds(nextSet);
      setSelectedFlower(batch[0]);
      setIsWatering(false);
      notify?.(`Magic water bloomed ${batch.length} nearby flower${batch.length > 1 ? 's' : ''}!`, '🚿');
      triggerFinaleIfComplete(nextSet);
    }, 650);
  };

  const handleResetGarden = () => {
    setBloomedIds(new Set());
    setSelectedFlower(null);
    setShowHeartFinale(false);
    notify?.('Fresh flower buds planted! Tap to bloom them again 🌱', '🌷');
  };

  const handleMeadowMove = (e) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: ny * -3.5, ry: nx * 4.5 });
  };

  const bfA = flowers[butterflyTargetA] || flowers[0];
  const bfB = flowers[butterflyTargetB] || flowers[4];

  return (
    <section className="section-stage" aria-label="Santhuuu's Magical Bloom Garden">
      <div className="clay-card fairyland-hero">
        <div className="section-pill">🌷 Interactive 3D Garden</div>
        <h1 className="section-title">{fairyland.greetingTitle}</h1>
        <p className="section-subtitle">{fairyland.greetingSubtitle}</p>

        <div
          style={{
            marginTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <button
            type="button"
            className="magic-btn"
            onClick={handleWateringCan}
            disabled={isWatering}
          >
            <Droplets size={18} />
            <span>{isWatering ? 'Watering Buds... 💧' : 'Water Nearby Flowers 🚿'}</span>
          </button>

          <button
            type="button"
            className="magic-btn-soft"
            onClick={() => {
              setIsNight((n) => !n);
              notify?.(
                !isNight
                  ? 'Switched to Starry Night Glow! ✨'
                  : 'Switched to Sunny Pastel Day! ☀️',
                !isNight ? '🌙' : '☀️'
              );
            }}
          >
            {isNight ? <Sun size={16} /> : <Moon size={16} />}
            <span>{isNight ? 'Daylight Mode' : 'Night Glow Mode'}</span>
          </button>

          <button
            type="button"
            className="magic-btn-soft"
            onClick={() => onNavigate('constellation')}
          >
            🌌 Constellation
          </button>

          <button
            type="button"
            className="magic-btn-soft"
            onClick={() => onNavigate('birthday-surprise')}
          >
            🏰 Birthday Castle
          </button>
        </div>
      </div>

      {/* 3D Interactive Bloom Garden Stage */}
      <div className="fairyland-stage-wrap">
        <div
          className={`fairyland-meadow bloom-garden-stage ${isNight ? 'night-mode' : 'day-mode'}`}
          onPointerMove={handleMeadowMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={
            canTilt
              ? { transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
              : undefined
          }
        >
          {/* Day Sun vs Night Moon + Stars */}
          <div className={`meadow-celestial ${isNight ? 'moon' : 'sun'}`} aria-hidden="true">
            {isNight ? '🌙' : '☀️'}
          </div>
          {isNight && (
            <div className="garden-night-stars" aria-hidden="true">
              {['✦', '✧', '✦', '✧', '✦'].map((s, i) => (
                <span
                  key={i}
                  style={{
                    position: 'absolute',
                    top: `${10 + i * 5}%`,
                    left: `${14 + i * 17}%`,
                    color: '#fff6c7',
                    animation: `twinkle 2.8s ease-in-out infinite ${i * 0.4}s`,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          )}

          {/* Volumetric Clouds */}
          <VolumetricCloud
            className="meadow-cloud-left"
            style={{ top: '10%', left: '6%', width: 132, opacity: isNight ? 0.38 : 0.9 }}
          />
          <VolumetricCloud
            className="meadow-cloud-right"
            style={{
              top: '12%',
              right: '8%',
              width: 118,
              opacity: isNight ? 0.35 : 0.86,
              animationDelay: '-4s',
            }}
          />

          {/* 3-Layer Grass Hills */}
          <div className="meadow-hill meadow-hill-far" aria-hidden="true" />
          <div className="meadow-hill meadow-hill-1" aria-hidden="true" />
          <div className="meadow-hill meadow-hill-2" aria-hidden="true" />

          {/* Tiny Mushrooms & Pastel Stones */}
          <div className="garden-ground-props" aria-hidden="true">
            <span className="garden-stone stone-1" />
            <span className="garden-stone stone-2" />
            <span className="garden-stone stone-3" />
            <span className="garden-mushroom" style={{ left: '10%', bottom: '8%' }}>
              🍄
            </span>
            <span className="garden-mushroom" style={{ right: '11%', bottom: '9%' }}>
              🍄
            </span>
          </div>

          {/* Glowing Fireflies */}
          {FIREFLIES.map((ff, idx) => (
            <span
              key={idx}
              className={`garden-firefly ${isNight ? 'bright' : ''}`}
              style={{ top: ff.top, left: ff.left, animationDelay: ff.delay }}
              aria-hidden="true"
            />
          ))}

          {/* Tiny Bees */}
          <TinyBee style={{ top: '24%', left: '28%' }} />
          <TinyBee style={{ top: '44%', right: '22%', animationDelay: '-2.5s' }} />

          {/* Butterflies that fly around and land on flowers */}
          <motion.div
            className="garden-perch-butterfly"
            animate={{ left: bfA.left, top: `calc(${bfA.top} - 28px)` }}
            transition={{ duration: 2.6, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <PastelButterfly wingA="#ff9fd0" wingB="#b993ff" />
          </motion.div>

          <motion.div
            className="garden-perch-butterfly"
            animate={{ left: bfB.left, top: `calc(${bfB.top} - 28px)` }}
            transition={{ duration: 2.9, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <PastelButterfly wingA="#D8EDFF" wingB="#FFD6E7" />
          </motion.div>

          {/* Top Bar: Collection Counter (0/10) + Interactive Watering Can */}
          <div className="garden-hud-bar">
            <span className="fairy-island-badge">
              🌸 Collected: {bloomedIds.size} / {flowers.length}
            </span>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <motion.button
                type="button"
                className="watering-can-pill"
                onClick={handleWateringCan}
                animate={isWatering ? { rotate: -26, scale: 1.08 } : { rotate: 0, scale: 1 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Water nearby flowers"
              >
                <span>🚿</span>
                <span>{isWatering ? 'Pouring...' : 'Watering Can'}</span>
              </motion.button>

              {bloomedIds.size > 0 && (
                <button
                  type="button"
                  className="fairy-island-badge"
                  style={{ border: '1px solid rgba(185,154,232,0.5)', cursor: 'pointer' }}
                  onClick={handleResetGarden}
                  title="Reset garden buds"
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Floating Petals Burst */}
          {floatingPetals.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: 0, x: p.dx, y: p.dy, scale: 1.15, rotate: 90 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                left: p.left,
                top: p.top,
                width: 11,
                height: 15,
                borderRadius: '50% 50% 50% 0',
                background: p.color,
                pointerEvents: 'none',
                zIndex: 6,
              }}
              aria-hidden="true"
            />
          ))}

          {/* 10 Interactive Flowers (Start as Tiny Closed Buds -> Grow & Bloom!) */}
          {flowers.map((flower, idx) => {
            const isBloomed = bloomedIds.has(flower.id);
            const isSelected = selectedFlower?.id === flower.id;

            return (
              <motion.button
                key={flower.id}
                type="button"
                className={`flower-hotspot garden-flower-spot ${isSelected ? 'active' : ''}`}
                style={{
                  top: flower.top,
                  left: flower.left,
                  '--sway-delay': `${(idx % 4) * -0.9}s`,
                }}
                onClick={() => handleFlowerClick(flower)}
                whileHover={{ scale: 1.14, y: -4 }}
                whileTap={{ scale: 0.94 }}
                aria-label={
                  isBloomed
                    ? `Read message from ${flower.name}`
                    : `Bloom ${flower.name} bud`
                }
              >
                <motion.div
                  animate={
                    isBloomed
                      ? { scale: [0.85, 1.16, 1], y: [4, -4, 0] }
                      : { scale: 0.9, y: 2 }
                  }
                  transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <Cute3DFlower
                    petalColor={flower.petalColor}
                    petalHighlight={flower.petalHighlight}
                    centerColor={flower.centerColor}
                    isBloomed={isBloomed}
                    isNight={isNight}
                  />
                </motion.div>
                <span className="flower-pedestal-shadow" aria-hidden="true" />
                <span className="flower-label">
                  {isBloomed ? '🌸 ' : '🌱 '}
                  {flower.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating Glass Friendship Message Card */}
      <AnimatePresence mode="wait">
        {selectedFlower && (
          <motion.div
            key={selectedFlower.id}
            className="flower-message-card"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <span className="section-pill" style={{ marginBottom: 0 }}>
                🌸 {selectedFlower.name}
              </span>
              <button
                type="button"
                className="os-ctrl-btn close"
                onClick={() => setSelectedFlower(null)}
                aria-label="Close flower message"
              >
                <X size={15} />
              </button>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '1.08rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                lineHeight: 1.58,
              }}
            >
              “{selectedFlower.message}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10/10 Magical Heart-Shaped Flower Celebration */}
      <AnimatePresence>
        {showHeartFinale && (
          <motion.div
            className="clay-card garden-heart-finale"
            initial={{ opacity: 0, scale: 0.9, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="heart-garden-ring" aria-hidden="true">
              {HEART_POSITIONS.map((pos, idx) => (
                <motion.span
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0.85, 1.15, 1], opacity: 1 }}
                  transition={{ delay: idx * 0.07, duration: 0.5 }}
                  style={{
                    position: 'absolute',
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                    fontSize: '1.65rem',
                  }}
                >
                  {idx % 2 === 0 ? '🌸' : '🌷'}
                </motion.span>
              ))}
              <span className="heart-center-sparkle">💗</span>
            </div>

            <div className="section-pill">✨ 10 / 10 Flowers Bloomed ✨</div>
            <h2
              style={{
                margin: '4px 0 10px',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.45rem, 3.2vw, 2rem)',
                color: 'var(--pink-deep)',
              }}
            >
              {fairyland.completionMessage}
            </h2>
            <p style={{ margin: '0 0 18px', fontWeight: 600, color: 'var(--text-muted)' }}>
              Every single flower in your magical garden opened just for you!
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="magic-btn" onClick={() => onSparkleBurst?.()}>
                <Sparkles size={17} />
                <span>More Petals &amp; Sparkles ✨</span>
              </button>
              <button type="button" className="magic-btn-soft" onClick={handleResetGarden}>
                <RotateCcw size={16} />
                <span>Grow Garden Again</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
