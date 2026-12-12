import React, { useEffect, useState } from 'react';

const CONFETTI_COLORS = ['#ff8bc4', '#b993ff', '#ffe28a', '#a8f0da', '#ffc2e2', '#ffffff'];

export default function ConfettiBurst({ burstKey }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!burstKey) return;

    const generated = Array.from({ length: 56 }, (_, idx) => ({
      id: `${burstKey}-${idx}`,
      left: `${5 + Math.random() * 90}%`,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      delay: `${Math.random() * 0.35}s`,
      duration: `${2.1 + Math.random() * 1.4}s`,
      size: `${8 + Math.random() * 8}px`,
      drift: `${(Math.random() - 0.5) * 140}px`,
      rotate: `${Math.random() * 540}deg`,
      isRound: idx % 3 === 0,
    }));

    setPieces(generated);
    const timer = setTimeout(() => setPieces([]), 3800);
    return () => clearTimeout(timer);
  }, [burstKey]);

  if (pieces.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1300,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes confettiFall {
          0% {
            opacity: 1;
            transform: translate3d(0, -30px, 0) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--drift), 102vh, 0) rotate(var(--rot));
          }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: 0,
            left: p.left,
            width: p.size,
            height: p.isRound ? p.size : `calc(${p.size} * 0.62)`,
            background: p.color,
            borderRadius: p.isRound ? '50%' : '3px',
            boxShadow: '0 2px 6px rgba(140, 88, 180, 0.18)',
            '--drift': p.drift,
            '--rot': p.rotate,
            animation: `confettiFall ${p.duration} cubic-bezier(0.22, 0.8, 0.45, 1) ${p.delay} forwards`,
          }}
        />
      ))}
    </div>
  );
}
