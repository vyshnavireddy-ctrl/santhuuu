import React, { useEffect, useState } from 'react';

const COLORS = ['#FFD6E7', '#DCC6F5', '#B99AE8', '#ffe28a', '#D8EDFF'];
const BURST_SYMBOLS = ['✨', '💜', '🌸', '⭐', '💗'];

function CuteFlowerCursor({ interactive, pressed, waving }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      className={waving ? 'cursor-flower-waving' : ''}
      style={{
        transform: `scale(${pressed ? 0.82 : interactive ? 1.22 : 1}) rotate(${interactive ? 24 : 0}deg)`,
        transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
        filter: interactive
          ? 'drop-shadow(0 0 10px rgba(244, 114, 182, 0.8))'
          : 'drop-shadow(0 3px 6px rgba(118, 85, 141, 0.32))',
      }}
      aria-hidden="true"
    >
      {/* Cute tiny green-mint leaf */}
      <path d="M23 24 C29 24, 33 28, 30 33 C25 32, 22 28, 23 24 Z" fill="#9de8cb" stroke="#5b8e7d" strokeWidth="1.2" />
      {/* 5 rounded pastel petals that wave when moving */}
      <g className="cursor-petals-group">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="18"
            cy="9"
            rx="5.2"
            ry="7.4"
            fill={idx % 2 === 0 ? (interactive ? '#ff9fd0' : '#FFD6E7') : '#DCC6F5'}
            stroke="#ffffff"
            strokeWidth="1.2"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
      </g>
      {/* Sunny center with tiny cute smile */}
      <circle cx="18" cy="18" r="6" fill="#ffe699" stroke="#ffffff" strokeWidth="1.3" />
      <circle cx="16.2" cy="17.3" r="0.9" fill="#76558D" />
      <circle cx="19.8" cy="17.3" r="0.9" fill="#76558D" />
      <path d="M16.2 19.6 Q18 21.1 19.8 19.6" fill="none" stroke="#76558D" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export default function CursorTrail() {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointerPos, setPointerPos] = useState({
    x: -100,
    y: -100,
    interactive: false,
    pressed: false,
    waving: false,
  });
  const [sparkles, setSparkles] = useState([]);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMode = () => {
      const active = pointerQuery.matches && !motionQuery.matches;
      setIsDesktopPointer(active);
      setReducedMotion(motionQuery.matches);
      document.body.classList.toggle('custom-cursor-active', active);
    };

    updateMode();
    pointerQuery.addEventListener('change', updateMode);
    motionQuery.addEventListener('change', updateMode);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      pointerQuery.removeEventListener('change', updateMode);
      motionQuery.removeEventListener('change', updateMode);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let lastSpawn = 0;
    let waveTimer = null;

    const handleMove = (e) => {
      if (!isDesktopPointer) return;
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('button, a, input, [role="button"], .polaroid-card')
      );
      setPointerPos((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        interactive: isInteractive,
        waving: true,
      }));

      if (waveTimer) clearTimeout(waveTimer);
      waveTimer = setTimeout(() => {
        setPointerPos((prev) => ({ ...prev, waving: false }));
      }, 200);

      const now = Date.now();
      if (now - lastSpawn < 46) return;
      lastSpawn = now;

      const id = now + Math.random();
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = 7 + Math.random() * 6;
      const isStar = Math.random() > 0.62;

      setSparkles((prev) => [
        ...prev.slice(-12),
        { id, x: e.clientX, y: e.clientY, color, size, isStar },
      ]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 680);
    };

    const handlePointerDown = (e) => {
      if (isDesktopPointer) {
        setPointerPos((prev) => ({ ...prev, pressed: true }));
      }
      const count = isDesktopPointer ? 7 : 4;
      const originX = e.clientX;
      const originY = e.clientY;
      if (!originX && !originY) return;

      const batch = Array.from({ length: count }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / count + Math.random() * 0.4;
        const dist = (isDesktopPointer ? 34 : 24) + Math.random() * 24;
        return {
          id: Date.now() + idx + Math.random(),
          x: originX,
          y: originY,
          bx: `${Math.cos(angle) * dist}px`,
          by: `${Math.sin(angle) * dist}px`,
          symbol: BURST_SYMBOLS[(idx + Math.floor(Math.random() * 3)) % BURST_SYMBOLS.length],
        };
      });

      setBursts((prev) => [...prev.slice(-14), ...batch]);
      setTimeout(() => {
        const batchIds = new Set(batch.map((b) => b.id));
        setBursts((prev) => prev.filter((item) => !batchIds.has(item.id)));
      }, 700);
    };

    const handlePointerUp = () => {
      if (isDesktopPointer) {
        setPointerPos((prev) => ({ ...prev, pressed: false }));
      }
    };

    const handleLeave = () => {
      setPointerPos((prev) => ({ ...prev, x: -100, y: -100 }));
    };

    if (isDesktopPointer) {
      window.addEventListener('pointermove', handleMove, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      document.addEventListener('mouseleave', handleLeave);
    }
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktopPointer, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="cursor-trail-layer" aria-hidden="true">
      {isDesktopPointer && pointerPos.x > 0 && (
        <>
          <div
            className={`cursor-halo ${pointerPos.interactive ? 'interactive' : ''}`}
            style={{ left: pointerPos.x, top: pointerPos.y }}
          />
          <div
            className="cute-cursor-pointer"
            style={{ left: pointerPos.x, top: pointerPos.y }}
          >
            <CuteFlowerCursor
              interactive={pointerPos.interactive}
              pressed={pointerPos.pressed}
              waving={pointerPos.waving}
            />
          </div>
        </>
      )}

      {sparkles.map((sp) => (
        <span
          key={sp.id}
          className="cursor-sparkle"
          style={{
            left: sp.x,
            top: sp.y,
            width: sp.isStar ? 'auto' : sp.size,
            height: sp.isStar ? 'auto' : sp.size,
            borderRadius: sp.isStar ? 0 : '50%',
            background: sp.isStar ? 'transparent' : sp.color,
            color: sp.color,
            fontSize: sp.isStar ? '0.85rem' : undefined,
            boxShadow: sp.isStar ? 'none' : `0 0 10px ${sp.color}`,
          }}
        >
          {sp.isStar ? '✦' : ''}
        </span>
      ))}

      {bursts.map((b) => (
        <span
          key={b.id}
          className="click-burst-particle"
          style={{
            left: b.x,
            top: b.y,
            fontSize: '0.9rem',
            '--bx': b.bx,
            '--by': b.by,
          }}
        >
          {b.symbol}
        </span>
      ))}
    </div>
  );
}
