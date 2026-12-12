import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { masterFeaturesConfig } from '../../config/masterFeaturesConfig';
import { universeConfig } from '../../config/universeConfig';

export default function DreamWorldsHub({ onSparkleBurst, notify }) {
  const [activeWorld, setActiveWorld] = useState('planet');

  // 11. Tiny Fairy Door
  const [fairyDoorOpen, setFairyDoorOpen] = useState(false);

  // 12. Our Friendship Planet
  const [discoveredMoons, setDiscoveredMoons] = useState(() => new Set());
  const [selectedMoon, setSelectedMoon] = useState(null);

  // 13. Friendship Snow Globe
  const [shakingGlobe, setShakingGlobe] = useState(false);
  const [globeMsg, setGlobeMsg] = useState(null);

  // 15. Santhuuu's Birthday Room
  const [roomSurprise, setRoomSurprise] = useState(
    'Tap any object in Santhuuu’s Birthday Room to reveal a cute surprise! ✨'
  );

  const handleMoonClick = (moon) => {
    const next = new Set(discoveredMoons);
    next.add(moon.id);
    setDiscoveredMoons(next);
    setSelectedMoon(moon);
    notify?.(`Discovered ${moon.label} (${next.size}/${masterFeaturesConfig.planetMoons.length})!`, moon.emoji);
  };

  const handleShakeGlobe = () => {
    if (shakingGlobe) return;
    setShakingGlobe(true);
    setGlobeMsg(null);
    setTimeout(() => {
      setShakingGlobe(false);
      const msgs = masterFeaturesConfig.snowGlobeMessages;
      setGlobeMsg(msgs[Math.floor(Math.random() * msgs.length)]);
      onSparkleBurst?.();
    }, 1050);
  };

  const planetBrightness = 1 + discoveredMoons.size * 0.08;

  return (
    <section className="section-stage" aria-label="Dream Worlds & Birthday Room">
      <div className="section-header">
        <span className="section-pill">🪐 Magical Dream Worlds</span>
        <h2 className="section-title">Planet, Snow Globe, Fairy Door &amp; Room</h2>
        <p className="section-subtitle">
          Explore our 3D friendship planet, shake the snow globe, peek behind the tiny fairy door,
          and click every decoration in Santhuuu’s Birthday Room!
        </p>
      </div>

      <div className="funzone-tabs-wrap">
        <div className="funzone-tabs" role="tablist" aria-label="Dream Worlds">
          {[
            { id: 'planet', label: '🪐 Friendship Planet' },
            { id: 'snowglobe', label: '❄️ Snow Globe' },
            { id: 'fairydoor', label: '🧚 Tiny Fairy Door' },
            { id: 'room', label: '🎂 Birthday Room' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeWorld === tab.id}
              className={activeWorld === tab.id ? 'magic-btn' : 'magic-btn-soft'}
              onClick={() => setActiveWorld(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 12. Our Friendship Planet */}
      {activeWorld === 'planet' && (
        <div className="clay-card toy-card-center" style={{ maxWidth: 740 }}>
          <div className="section-pill">
            🪐 Planet Brightness: {discoveredMoons.size}/{masterFeaturesConfig.planetMoons.length} Moons
          </div>

          <div className="friendship-planet-stage">
            <div
              className="planet-core-3d"
              style={{
                filter: `brightness(${planetBrightness}) drop-shadow(0 0 ${16 + discoveredMoons.size * 6}px rgba(255, 214, 231, 0.85))`,
              }}
            >
              <div className="planet-3d-ring" />
              <span>Santhuuu’s World 💖</span>
            </div>

            <div className="moons-orbit-grid">
              {masterFeaturesConfig.planetMoons.map((moon) => {
                const lit = discoveredMoons.has(moon.id);
                return (
                  <motion.button
                    key={moon.id}
                    type="button"
                    className={`moon-chip-btn ${lit ? 'lit' : ''}`}
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleMoonClick(moon)}
                  >
                    <span>{moon.emoji}</span>
                    <span>{moon.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {selectedMoon && (
            <motion.p
              key={selectedMoon.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="toy-message-pill"
            >
              {selectedMoon.emoji} {selectedMoon.message}
            </motion.p>
          )}
        </div>
      )}

      {/* 13. Friendship Snow Globe */}
      {activeWorld === 'snowglobe' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">❄️ Friendship Snow Globe</div>

          <motion.div
            className="snow-globe-dome"
            animate={
              shakingGlobe
                ? { rotate: [-8, 8, -7, 7, -4, 4, 0], y: [0, -8, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 0.95 }}
            onClick={handleShakeGlobe}
            role="button"
            tabIndex={0}
            aria-label="Shake friendship snow globe"
          >
            {shakingGlobe && (
              <div className="snow-flakes-burst" aria-hidden="true">
                {['❄️', '✨', '💗', '⭐', '❄️', '💜'].map((f, i) => (
                  <span key={i} style={{ left: `${14 + i * 14}%`, animationDelay: `${i * 0.08}s` }}>
                    {f}
                  </span>
                ))}
              </div>
            )}
            <div style={{ fontSize: '2.5rem' }}>🧸🌸🧸</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--deep-purple)' }}>
              Bestie Wonderland
            </div>
          </motion.div>
          <div className="snow-globe-base">Santhuuu &amp; Bestie ❄️</div>

          {globeMsg && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="toy-message-pill"
            >
              {globeMsg}
            </motion.p>
          )}

          <button type="button" className="magic-btn" onClick={handleShakeGlobe}>
            <Sparkles size={17} />
            <span>{shakingGlobe ? 'Snowing... ❄️' : 'Shake Snow Globe ❄️'}</span>
          </button>
        </div>
      )}

      {/* 11. Tiny Fairy Door */}
      {activeWorld === 'fairydoor' && (
        <div className="clay-card toy-card-center">
          <div className="section-pill">🧚 Tiny Garden Fairy Door</div>

          <button
            type="button"
            className={`tiny-fairy-door-frame ${fairyDoorOpen ? 'open' : ''}`}
            onClick={() => {
              setFairyDoorOpen((o) => !o);
              if (!fairyDoorOpen) onSparkleBurst?.();
            }}
            aria-expanded={fairyDoorOpen}
          >
            {!fairyDoorOpen ? (
              <div className="tiny-door-closed">
                <span>🧚‍♀️✨</span>
                <strong>Tap to Open</strong>
              </div>
            ) : (
              <div className="tiny-door-room">
                <span>⭐🎁🌸</span>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem', fontWeight: 700 }}>
                  Secret Fairy Room: “May tiny miracles follow you everywhere, Santhuuu!” 💗
                </p>
              </div>
            )}
          </button>

          <button
            type="button"
            className="magic-btn-soft"
            onClick={() => setFairyDoorOpen((o) => !o)}
          >
            {fairyDoorOpen ? 'Close Fairy Door 🌿' : 'Open Fairy Door 🧚'}
          </button>
        </div>
      )}

      {/* 15. Santhuuu's Birthday Room */}
      {activeWorld === 'room' && (
        <div className="clay-card" style={{ padding: 26, maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <div className="glowing-neon-name">✨ SANTHUUU ✨</div>

          <div className="birthday-room-stage">
            {[
              { emoji: '🎂', label: '3D Cake', msg: '🎂 Birthday Cake: Make a wish, birthday queen! Endless sweetness ahead!' },
              { emoji: '🎈', label: 'Balloons', msg: '🎈 Party Balloons: Pop! Sending 100 colourful happy vibes!' },
              { emoji: '🧸', label: 'Teddy Bear', msg: '🧸 Party Teddy: Giving Santhuuu the coziest birthday squeeze!' },
              { emoji: '🎁', label: 'Floating Gift', msg: '🎁 Secret Gift: Packed with bestie love, laughs & forever memories!' },
              { emoji: '🌸', label: 'Flowers', msg: '🌸 Room Blooms: Fresh pastel blossoms celebrating your special day!' },
            ].map((item) => (
              <motion.button
                key={item.label}
                type="button"
                className="room-prop-btn"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setRoomSurprise(item.msg);
                  onSparkleBurst?.();
                }}
              >
                <span style={{ fontSize: '2.3rem' }}>{item.emoji}</span>
                <span>{item.label}</span>
              </motion.button>
            ))}

            <button
              type="button"
              className="room-photo-frame"
              onClick={() =>
                setRoomSurprise('📸 Wall Frame: You can customize all birthday photos in universeConfig.js!')
              }
            >
              <img
                src={universeConfig.memories[0].src}
                alt="Birthday room memory frame"
                style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 10 }}
              />
              <span>Photo Frame</span>
            </button>
          </div>

          <p className="toy-message-pill" style={{ marginTop: 18 }}>
            {roomSurprise}
          </p>
        </div>
      )}
    </section>
  );
}
