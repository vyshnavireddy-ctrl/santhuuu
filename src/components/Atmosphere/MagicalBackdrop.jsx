import React, { useEffect, useRef, useState } from 'react';

const BUTTERFLIES = [
  { top: '14%', left: '7%', delay: '0s', wingA: '#FFD6E7', wingB: '#B99AE8' },
  { top: '26%', left: '88%', delay: '-3.2s', wingA: '#DCC6F5', wingB: '#ff9fd0' },
  { top: '68%', left: '9%', delay: '-5.5s', wingA: '#ffb8df', wingB: '#ffe89e' },
  { top: '76%', left: '84%', delay: '-2.1s', wingA: '#D8EDFF', wingB: '#ff9fd0' },
];

const STARS = [
  { top: '9%', left: '22%', delay: '0.2s', char: '✦' },
  { top: '17%', left: '72%', delay: '1.1s', char: '✧' },
  { top: '34%', left: '15%', delay: '1.8s', char: '✦' },
  { top: '48%', left: '91%', delay: '0.6s', char: '✧' },
  { top: '62%', left: '78%', delay: '2.4s', char: '✦' },
  { top: '82%', left: '26%', delay: '1.4s', char: '✧' },
];

const VOLUMETRIC_CLOUDS = [
  { top: '7%', left: '4%', scale: 0.95, delay: '0s', driftDuration: '28s' },
  { top: '15%', left: '72%', scale: 1.12, delay: '-4s', driftDuration: '34s' },
  { top: '72%', left: '66%', scale: 0.88, delay: '-8s', driftDuration: '30s' },
  { top: '52%', left: '8%', scale: 0.72, delay: '-12s', driftDuration: '38s' },
];

export function PastelButterfly({ wingA = '#ff99cc', wingB = '#caa8ff' }) {
  return (
    <svg className="butterfly-svg" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M31 32 C16 10, 4 16, 10 34 C13 42, 24 40, 31 33 Z" fill={wingA} opacity="0.92" />
      <path d="M33 32 C48 10, 60 16, 54 34 C51 42, 40 40, 33 33 Z" fill={wingB} opacity="0.92" />
      <path d="M31 35 C20 40, 14 52, 24 54 C30 55, 31 44, 31 35 Z" fill={wingB} opacity="0.84" />
      <path d="M33 35 C44 40, 50 52, 40 54 C34 55, 33 44, 33 35 Z" fill={wingA} opacity="0.84" />
      <rect x="30.5" y="22" width="3" height="22" rx="1.5" fill="#76558D" />
    </svg>
  );
}

export function VolumetricCloud({ style, className = '' }) {
  return (
    <div className={`volumetric-cloud ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 220 110" width="100%" height="100%">
        <defs>
          <linearGradient id="cloudBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="68%" stopColor="#fdf2fb" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#e5d4fa" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="cloudHighlight" cx="42%" cy="25%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Soft underside shadow */}
        <ellipse cx="110" cy="86" rx="76" ry="14" fill="rgba(118, 85, 141, 0.14)" />
        {/* Sculpted cloud puffs */}
        <path
          d="M46 82 C26 82 16 68 20 52 C24 38 38 32 52 36 C60 18 82 10 104 16 C122 8 148 16 156 36 C174 34 192 44 194 60 C196 75 182 82 164 82 Z"
          fill="url(#cloudBody)"
        />
        <circle cx="96" cy="40" r="28" fill="url(#cloudHighlight)" />
        <circle cx="142" cy="48" r="22" fill="url(#cloudHighlight)" opacity="0.85" />
      </svg>
    </div>
  );
}

function FloatingFantasyIsland({ variant = 'castle', style, width = 176 }) {
  return (
    <div className="bg-floating-island" style={{ ...style, width }}>
      <svg viewBox="0 0 180 156" width="100%" height="auto" aria-hidden="true">
        <defs>
          <linearGradient id={`rockL-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EAD8FF" />
            <stop offset="100%" stopColor="#B99AE8" />
          </linearGradient>
          <linearGradient id={`rockR-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9AEF2" />
            <stop offset="100%" stopColor="#8E6DB2" />
          </linearGradient>
          <radialGradient id={`aura-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD6E7" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFD6E7" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft island under-glow */}
        <ellipse cx="90" cy="112" rx="68" ry="26" fill={`url(#aura-${variant})`} />

        {/* Faceted 3D Crystal Base */}
        <polygon points="24,84 90,84 90,144 46,120" fill={`url(#rockL-${variant})`} />
        <polygon points="90,84 156,84 134,120 90,144" fill={`url(#rockR-${variant})`} />
        <polygon points="56,126 64,146 72,130" fill="#FFD6E7" opacity="0.85" />
        <polygon points="116,124 124,142 130,118" fill="#D8EDFF" opacity="0.85" />

        {/* 3D Turf Rim & Top Surface */}
        <ellipse cx="90" cy="84" rx="68" ry="17" fill="#DCC6F5" />
        <ellipse cx="90" cy="80" rx="66" ry="15" fill="#FFF8F0" />
        <ellipse cx="90" cy="79" rx="60" ry="11" fill="#FFE6F2" opacity="0.82" />

        {variant === 'castle' ? (
          <g>
            {/* 3D Pastel Castle */}
            <rect x="58" y="42" width="64" height="36" rx="6" fill="#FFF8F0" />
            <rect x="92" y="42" width="30" height="36" rx="4" fill="#F2EAFF" />
            <rect x="44" y="32" width="18" height="46" rx="5" fill="#F2EAFF" />
            <rect x="118" y="32" width="18" height="46" rx="5" fill="#E4D2FA" />
            <rect x="78" y="20" width="24" height="58" rx="6" fill="#ffffff" />
            {/* Roof Cones */}
            <polygon points="41,32 53,12 65,32" fill="#f472b6" />
            <polygon points="115,32 127,12 139,32" fill="#f472b6" />
            <polygon points="75,20 90,2 105,20" fill="#B99AE8" />
            {/* Glowing Castle Door & Windows */}
            <path d="M83 78 L83 60 A7 7 0 0 1 97 60 L97 78 Z" fill="#9A72CF" />
            <circle cx="90" cy="40" r="4" fill="#ffe699" />
            <circle cx="53" cy="48" r="2.5" fill="#ffe699" />
            <circle cx="127" cy="48" r="2.5" fill="#ffe699" />
          </g>
        ) : variant === 'mushroom' ? (
          <g>
            {/* 3D Fairy Mushroom Grove */}
            <rect x="56" y="54" width="10" height="24" rx="5" fill="#FFF8F0" />
            <path d="M40 56 Q61 32 82 56 Z" fill="#f472b6" />
            <circle cx="55" cy="48" r="3" fill="#fff" />
            <circle cx="67" cy="50" r="2.2" fill="#fff" />

            <rect x="108" y="58" width="8" height="20" rx="4" fill="#FFF8F0" />
            <path d="M95 59 Q112 40 129 59 Z" fill="#B99AE8" />
            <circle cx="108" cy="52" r="2.4" fill="#fff" />

            <circle cx="88" cy="70" r="7" fill="#FFD6E7" />
            <circle cx="88" cy="70" r="3" fill="#ffe699" />
          </g>
        ) : (
          <g>
            {/* Distant Crystal Archway */}
            <path
              d="M66 78 C66 48, 114 48, 114 78"
              fill="none"
              stroke="#FFF8F0"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="90" cy="52" r="5" fill="#ffe699" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function MagicalBackdrop() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [enableRich3D, setEnableRich3D] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const desktopQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMode = () => {
      setEnableRich3D(desktopQuery.matches && !motionQuery.matches);
    };

    syncMode();
    desktopQuery.addEventListener('change', syncMode);
    motionQuery.addEventListener('change', syncMode);

    return () => {
      desktopQuery.removeEventListener('change', syncMode);
      motionQuery.removeEventListener('change', syncMode);
    };
  }, []);

  useEffect(() => {
    if (!enableRich3D) {
      setParallax({ x: 0, y: 0 });
      return;
    }

    let rafId = null;
    let isAnimating = false;

    const animateSmooth = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.12;
      currentRef.current.y += dy * 0.12;

      setParallax({
        x: currentRef.current.x,
        y: currentRef.current.y,
      });

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        rafId = window.requestAnimationFrame(animateSmooth);
      } else {
        isAnimating = false;
      }
    };

    const handlePointerMove = (e) => {
      targetRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(animateSmooth);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enableRich3D]);

  return (
    <div className="magical-backdrop" aria-hidden="true">
      {/* Ambient Lighting & Sunbeam Shafts */}
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div className="ambient-orb orb-3" />
      <div className="sunbeam-ray ray-1" />
      <div className="sunbeam-ray ray-2" />

      {/* Deep Parallax Layer: Floating 3D Islands & Volumetric Clouds */}
      <div
        className="parallax-layer"
        style={{
          transform: enableRich3D
            ? `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0) rotateX(${parallax.y * -1.4}deg) rotateY(${parallax.x * 1.4}deg)`
            : undefined,
        }}
      >
        {enableRich3D && (
          <>
            <FloatingFantasyIsland
              variant="castle"
              width={186}
              style={{ top: '10%', right: '2.5%', opacity: 0.84 }}
            />
            <FloatingFantasyIsland
              variant="mushroom"
              width={168}
              style={{ bottom: '9%', left: '1.5%', opacity: 0.82, animationDelay: '-3.8s' }}
            />
            <FloatingFantasyIsland
              variant="arch"
              width={126}
              style={{ top: '44%', left: '2%', opacity: 0.55, animationDelay: '-6.2s' }}
            />
          </>
        )}

        {(enableRich3D ? VOLUMETRIC_CLOUDS : VOLUMETRIC_CLOUDS.slice(0, 2)).map((cloud, idx) => (
          <VolumetricCloud
            key={`cloud-${idx}`}
            style={{
              top: cloud.top,
              left: cloud.left,
              width: `${168 * cloud.scale}px`,
              animationDelay: cloud.delay,
              '--drift-dur': cloud.driftDuration,
            }}
          />
        ))}
      </div>

      {/* Mid Parallax Layer: Glowing Stars & Floating Flowers */}
      <div
        className="parallax-layer"
        style={{
          transform: enableRich3D
            ? `translate3d(${parallax.x * 18}px, ${parallax.y * 14}px, 0)`
            : undefined,
        }}
      >
        {STARS.map((star, idx) => (
          <span
            key={`star-${idx}`}
            className="bg-star"
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          >
            {star.char}
          </span>
        ))}
        {enableRich3D && (
          <>
            <span className="bg-star" style={{ top: '28%', left: '4%', fontSize: '1.2rem' }}>
              🌸
            </span>
            <span
              className="bg-star"
              style={{ top: '56%', right: '5%', fontSize: '1.15rem', animationDelay: '-1.8s' }}
            >
              🍄
            </span>
          </>
        )}
      </div>

      {/* Foreground Parallax Layer: Fluttering Butterflies */}
      <div
        className="parallax-layer"
        style={{
          transform: enableRich3D
            ? `translate3d(${parallax.x * 26}px, ${parallax.y * 20}px, 0)`
            : undefined,
        }}
      >
        {(enableRich3D ? BUTTERFLIES : BUTTERFLIES.slice(0, 2)).map((bf, idx) => (
          <div
            key={`bf-${idx}`}
            className="bg-butterfly"
            style={{ top: bf.top, left: bf.left, animationDelay: bf.delay }}
          >
            <PastelButterfly wingA={bf.wingA} wingB={bf.wingB} />
          </div>
        ))}
      </div>
    </div>
  );
}
