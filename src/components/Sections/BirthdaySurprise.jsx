import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

const BALLOONS = [
  { left: '10%', icon: '🎈', sway: '22px', delay: '0s' },
  { left: '24%', icon: '🩷', sway: '-18px', delay: '0.2s' },
  { left: '40%', icon: '🎈', sway: '26px', delay: '0.1s' },
  { left: '58%', icon: '💜', sway: '-24px', delay: '0.3s' },
  { left: '74%', icon: '🎈', sway: '18px', delay: '0.15s' },
  { left: '88%', icon: '🎀', sway: '-20px', delay: '0.25s' },
];

const GIFT_HEARTS = Array.from({ length: 14 }, (_, idx) => ({
  id: idx,
  x: (Math.random() - 0.5) * 240,
  y: -50 - Math.random() * 140,
  symbol: idx % 2 === 0 ? '💖' : '💜',
}));

function SatinBow3D() {
  return (
    <svg width="86" height="48" viewBox="0 0 86 48" aria-hidden="true">
      <defs>
        <linearGradient id="bowLoopL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb3d9" />
          <stop offset="100%" stopColor="#e84b98" />
        </linearGradient>
        <linearGradient id="bowLoopR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc6e3" />
          <stop offset="100%" stopColor="#db3f8c" />
        </linearGradient>
      </defs>
      {/* Ribbon tails */}
      <path d="M38 26 L22 45 L32 45 L42 29 Z" fill="#e64b97" />
      <path d="M48 26 L64 45 L54 45 L44 29 Z" fill="#d83a88" />
      {/* Sculpted 3D loops */}
      <path d="M42 22 C24 4, 6 10, 10 25 C14 37, 30 33, 42 24 Z" fill="url(#bowLoopL)" />
      <path d="M44 22 C62 4, 80 10, 76 25 C72 37, 56 33, 44 24 Z" fill="url(#bowLoopR)" />
      {/* Inner loop highlight */}
      <ellipse cx="24" cy="20" rx="7" ry="4" fill="#ffe6f3" opacity="0.45" transform="rotate(-15 24 20)" />
      <ellipse cx="62" cy="20" rx="7" ry="4" fill="#ffe6f3" opacity="0.45" transform="rotate(15 62 20)" />
      {/* Center satin knot */}
      <rect x="36" y="15" width="14" height="14" rx="6" fill="#ff7dc0" stroke="#ffe4f2" strokeWidth="1.5" />
    </svg>
  );
}

export default function BirthdaySurprise({ onSparkleBurst, notify }) {
  const { birthdaySurprise } = universeConfig;
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [isOpeningGift, setIsOpeningGift] = useState(false);
  const [cakeTilt, setCakeTilt] = useState({ rx: 4, ry: 0 });
  const [canTilt, setCanTilt] = useState(false);

  const giftBoxRef = useRef(null);
  const giftLidRef = useRef(null);
  const giftBowRef = useRef(null);
  const giftShadowRef = useRef(null);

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

  useEffect(() => {
    if (!showBalloons) return;
    const t = setTimeout(() => setShowBalloons(false), 4500);
    return () => clearTimeout(t);
  }, [showBalloons]);

  const handleCakePointer = (e) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCakeTilt({ rx: 4 - ny * 10, ry: nx * 16 });
  };

  const handleMakeWish = () => {
    setCandlesBlown(true);
    setShowBalloons(true);
    onSparkleBurst?.();
    notify?.('Wish sent to the stars! Balloons & confetti released! 🎂', '🎈');
  };

  const handleRelight = () => {
    setCandlesBlown(false);
    notify?.('Candles relit for another birthday wish! ✨', '🕯️');
  };

  const handleOpenGift = () => {
    if (isOpeningGift) return;

    if (giftOpened) {
      gsap.set(
        [giftBoxRef.current, giftLidRef.current, giftBowRef.current, giftShadowRef.current],
        { clearProps: 'all' }
      );
      setGiftOpened(false);
      return;
    }

    setIsOpeningGift(true);
    const tl = gsap.timeline({
      onComplete: () => {
        setGiftOpened(true);
        setIsOpeningGift(false);
        onSparkleBurst?.();
        notify?.('You unwrapped your special birthday letter & photo! 💌', '🎁');
      },
    });

    tl.to(giftBoxRef.current, {
      rotation: -4,
      y: -8,
      duration: 0.14,
      ease: 'power2.out',
    })
      .to(
        giftShadowRef.current,
        { scale: 0.86, opacity: 0.5, duration: 0.14 },
        '<'
      )
      .to(giftBoxRef.current, {
        rotation: 4,
        y: -12,
        duration: 0.14,
        yoyo: true,
        repeat: 2,
      })
      .to(giftBoxRef.current, { rotation: 0, y: 0, duration: 0.12 })
      .to(
        giftShadowRef.current,
        { scale: 1, opacity: 0.9, duration: 0.12 },
        '<'
      )
      .to(
        giftBowRef.current,
        {
          y: -18,
          scale: 1.22,
          rotation: 10,
          duration: 0.3,
          ease: 'back.out(1.7)',
        },
        '-=0.04'
      )
      .to(
        giftLidRef.current,
        {
          y: -52,
          x: -10,
          rotation: -18,
          scale: 0.96,
          duration: 0.52,
          ease: 'back.out(1.6)',
        },
        '-=0.16'
      );
  };

  return (
    <section className="section-stage" aria-label="Birthday Castle celebration">
      {showBalloons && (
        <div className="balloon-layer" aria-hidden="true">
          {BALLOONS.map((b, idx) => (
            <span
              key={idx}
              className="rising-balloon"
              style={{ left: b.left, animationDelay: b.delay, '--sway': b.sway }}
            >
              {b.icon}
            </span>
          ))}
        </div>
      )}

      <div className="section-header">
        <span className="section-pill">🏰 Birthday Castle Finale</span>
        <h2 className="section-title">{birthdaySurprise.headline}</h2>
        <p className="section-subtitle">{birthdaySurprise.wishPrompt}</p>
      </div>

      <div className="surprise-stage">
        {/* 3-Layer Cylindrical 3D Pastel Cake */}
        <div
          className="clay-card cake-pedestal"
          onPointerMove={handleCakePointer}
          onPointerLeave={() => setCakeTilt({ rx: 4, ry: 0 })}
        >
          <div className="section-pill">🎂 3-Layer Pastel Cake</div>

          <div
            className="css-cake-3d"
            style={
              canTilt
                ? {
                    transform: `rotateX(${cakeTilt.rx}deg) rotateY(${cakeTilt.ry}deg)`,
                  }
                : undefined
            }
            aria-label="Three-layer lavender and pink 3D birthday cake with glowing candles"
          >
            {/* Warm Radial Candlelight Ambient Halo */}
            <div
              className={`cake-candle-halo ${candlesBlown ? 'blown-out' : ''}`}
              aria-hidden="true"
            />

            <div className="cake-candles-row">
              {[0, 1, 2, 3].map((c) => (
                <div key={c} className="cake-candle">
                  <span className={`candle-flame ${candlesBlown ? 'blown-out' : ''}`} />
                </div>
              ))}
            </div>

            <div className="cake-tier-1">
              <div className="cake-icing-drip" />
              <div className="cake-pearls-row" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="cake-flowers-row" aria-hidden="true">
                <span>🌸</span>
                <span>🌼</span>
              </div>
            </div>

            <div className="cake-tier-2">
              <div className="cake-icing-drip" />
              <div className="cake-ribbon-band" />
            </div>

            <div className="cake-tier-3">
              <div className="cake-icing-drip" />
              <div className="cake-pearls-row" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="cake-flowers-row" aria-hidden="true">
                <span>🌷</span>
                <span>🌸</span>
                <span>🌷</span>
              </div>
            </div>

            <div className="cake-plate" />
          </div>

          {candlesBlown && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                margin: '0 0 14px',
                padding: '12px 16px',
                borderRadius: 16,
                background: 'rgba(255, 255, 255, 0.94)',
                fontWeight: 700,
                color: 'var(--pink-deep)',
                textAlign: 'center',
              }}
            >
              {birthdaySurprise.wishGrantedMessage}
            </motion.p>
          )}

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="magic-btn" onClick={handleMakeWish}>
              <Sparkles size={18} />
              <span>Make a Wish ✨</span>
            </button>
            {candlesBlown && (
              <button type="button" className="magic-btn-soft" onClick={handleRelight}>
                🕯️ Relight Candles
              </button>
            )}
          </div>
        </div>

        {/* Multi-Face 3D Lavender Gift Box */}
        <div className="clay-card gift-stage" style={{ position: 'relative', overflow: 'hidden' }}>
          <span className="section-pill">🎁 Royal 3D Birthday Gift</span>
          <p style={{ margin: '4px 0 8px', fontWeight: 600, color: 'var(--text-muted)' }}>
            {birthdaySurprise.giftHint}
          </p>

          {giftOpened && (
            <div
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              aria-hidden="true"
            >
              {GIFT_HEARTS.map((h) => (
                <motion.span
                  key={h.id}
                  initial={{ opacity: 0, x: 0, y: 0 }}
                  animate={{ opacity: [0, 1, 0], x: h.x, y: h.y }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '28%',
                    fontSize: '1.25rem',
                  }}
                >
                  {h.symbol}
                </motion.span>
              ))}
            </div>
          )}

          <div className="gift-3d-pedestal">
            <button
              ref={giftBoxRef}
              type="button"
              className={`gift-box-btn ${giftOpened ? 'opened' : ''}`}
              onClick={handleOpenGift}
              aria-expanded={giftOpened}
              aria-label={giftOpened ? 'Close birthday gift box' : 'Open your gift'}
            >
              {/* Inner golden-pink magic light when opened */}
              <div className={`gift-inner-glow ${giftOpened ? 'visible' : ''}`} aria-hidden="true" />

              {/* 3D Beveled Lid with Right Face & Satin Bow */}
              <div ref={giftLidRef} className="gift-lid-3d">
                <div className="gift-lid-top" />
                <div className="gift-lid-front">
                  <div className="gift-lid-ribbon-v" />
                </div>
                <div className="gift-lid-side" />
                <span ref={giftBowRef} className="gift-bow-wrap">
                  <SatinBow3D />
                </span>
              </div>

              {/* 3D Cube Base with Front + Right Side Face */}
              <div className="gift-base-3d">
                <div className="gift-base-front">
                  <div className="gift-ribbon-v" />
                  <div className="gift-ribbon-h" />
                </div>
                <div className="gift-base-side">
                  <div className="gift-ribbon-side-h" />
                </div>
              </div>
            </button>
            <div ref={giftShadowRef} className="gift-contact-shadow" aria-hidden="true" />
          </div>

          <button
            type="button"
            className="magic-btn"
            onClick={handleOpenGift}
            disabled={isOpeningGift}
          >
            <span>{giftOpened ? 'Close Gift Box 🎀' : 'Open Your Gift 🎁'}</span>
          </button>

          {giftOpened && (
            <motion.div
              className="gift-letter-modal"
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: '3px solid #ffffff',
                  boxShadow: '0 10px 22px rgba(118, 85, 141, 0.16)',
                  marginBottom: 16,
                  background: '#F2EAFF',
                }}
              >
                <img
                  src={birthdaySurprise.specialPhoto.src}
                  alt={birthdaySurprise.specialPhoto.caption}
                  style={{
                    width: '100%',
                    maxHeight: 260,
                    objectFit: 'cover',
                    objectPosition: 'center 22%',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    padding: '8px 12px',
                    background: '#ffffff',
                    fontFamily: 'var(--font-hand)',
                    fontSize: '1.38rem',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  {birthdaySurprise.specialPhoto.caption}
                </div>
              </div>

              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: 'var(--font-display)',
                  color: 'var(--pink-deep)',
                  fontSize: '1.3rem',
                }}
              >
                {birthdaySurprise.birthdayLetter.title}
              </h3>

              {birthdaySurprise.birthdayLetter.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: '0 0 10px',
                    lineHeight: 1.62,
                    fontWeight: 500,
                    color: 'var(--text-main)',
                  }}
                >
                  {para}
                </p>
              ))}

              <p style={{ margin: '14px 0 2px', fontWeight: 700, color: 'var(--text-muted)' }}>
                {birthdaySurprise.birthdayLetter.closing}
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-hand)',
                  fontSize: '1.68rem',
                  fontWeight: 700,
                  color: 'var(--deep-purple)',
                }}
              >
                {birthdaySurprise.birthdayLetter.signature}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
