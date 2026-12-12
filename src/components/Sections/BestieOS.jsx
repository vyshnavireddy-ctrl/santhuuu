import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Dices, Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

const DESKTOP_APPS = [
  {
    id: 'memories',
    name: 'Memories',
    icon: '📸',
    gradient: 'linear-gradient(145deg, #FFD6E7, #ffb0d9)',
  },
  {
    id: 'love-notes',
    name: 'Love Notes',
    icon: '💌',
    gradient: 'linear-gradient(145deg, #F2EAFF, #B99AE8)',
  },
  {
    id: 'music',
    name: 'Music Player',
    icon: '🎵',
    gradient: 'linear-gradient(145deg, #FFF8F0, #ffd49e)',
  },
  {
    id: 'quiz',
    name: 'Friendship Quiz',
    icon: '🧠',
    gradient: 'linear-gradient(145deg, #D8EDFF, #9ee2d4)',
  },
  {
    id: 'secret-folder',
    name: 'Secret Folder',
    icon: '🔐',
    gradient: 'linear-gradient(145deg, #D8EDFF, #b5c9ff)',
  },
  {
    id: 'birthday-gift',
    name: 'Birthday Gift',
    icon: '🎁',
    gradient: 'linear-gradient(145deg, #FFD6E7, #DCC6F5)',
  },
  {
    id: 'funny-generator',
    name: 'Funny Generator',
    icon: '😂',
    gradient: 'linear-gradient(145deg, #ffe9b8, #FFD6E7)',
  },
];

export default function BestieOS({ onNavigate, notify }) {
  const [openApps, setOpenApps] = useState([]); // array of appIds
  const [minimizedApps, setMinimizedApps] = useState([]);
  const [activeAppId, setActiveAppId] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const [noteIndex, setNoteIndex] = useState(0);
  const [previewPhotoIndex, setPreviewPhotoIndex] = useState(0);
  const [funnyIndex, setFunnyIndex] = useState(0);
  const [clockText, setClockText] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeAppId) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveAppId(null);
        setIsMaximized(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAppId]);

  const loveNotes = universeConfig.bestieOS.loveNotes;
  const memories = universeConfig.memories;
  const funnyMessages = universeConfig.funnyMessages;

  const launchApp = (app) => {
    setOpenApps((prev) => (prev.includes(app.id) ? prev : [...prev, app.id]));
    setMinimizedApps((prev) => prev.filter((id) => id !== app.id));
    setActiveAppId(app.id);
    notify?.(`Launched ${app.name} in Bestie OS`, app.icon);
  };

  const closeApp = (appId) => {
    setOpenApps((prev) => prev.filter((id) => id !== appId));
    setMinimizedApps((prev) => prev.filter((id) => id !== appId));
    if (activeAppId === appId) {
      setActiveAppId(null);
      setIsMaximized(false);
    }
  };

  const minimizeApp = (appId) => {
    setMinimizedApps((prev) => (prev.includes(appId) ? prev : [...prev, appId]));
    setActiveAppId(null);
    setIsMaximized(false);
  };

  const restoreFromTaskbar = (appId) => {
    setMinimizedApps((prev) => prev.filter((id) => id !== appId));
    setActiveAppId(appId);
  };

  const activeApp =
    activeAppId && !minimizedApps.includes(activeAppId)
      ? DESKTOP_APPS.find((a) => a.id === activeAppId)
      : null;

  const nextFunny = () => {
    setFunnyIndex((prev) => (prev + 1) % funnyMessages.length);
  };

  return (
    <section className="section-stage" aria-label="Bestie OS desktop">
      <div className="section-header">
        <span className="section-pill">💻 Bestie OS v2.0</span>
        <h2 className="section-title">Santhuuu’s Pastel Desktop</h2>
        <p className="section-subtitle">
          Launch mini-apps, minimize windows to the taskbar, maximize views, or jump into any
          magical world!
        </p>
      </div>

      <div className="bestie-os-desktop">
        <div className="os-topbar">
          <span>🎀 BestieOS 2.0 · {universeConfig.friendName}</span>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <span>📶 Sparkle-Fi</span>
            <span>🔋 Love 100%</span>
            {clockText && <span>🕒 {clockText}</span>}
          </div>
        </div>

        <div className="os-grid">
          {DESKTOP_APPS.map((app) => (
            <motion.button
              key={app.id}
              type="button"
              className="os-app-icon"
              onClick={() => launchApp(app)}
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="os-app-tile" style={{ background: app.gradient }}>
                {app.icon}
              </span>
              <span className="os-app-name">{app.name}</span>
            </motion.button>
          ))}
        </div>

        <div className="os-taskbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              style={{
                fontWeight: 800,
                fontSize: '0.84rem',
                color: 'var(--deep-purple)',
                marginRight: 4,
              }}
            >
              🌸 Taskbar:
            </span>
            {openApps.length === 0 ? (
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Tap any icon above to open a window!
              </span>
            ) : (
              openApps.map((id) => {
                const app = DESKTOP_APPS.find((a) => a.id === id);
                if (!app) return null;
                const isMin = minimizedApps.includes(id);
                const isCurr = activeAppId === id && !isMin;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`os-taskbar-pill ${isCurr ? 'active' : ''}`}
                    onClick={() => (isCurr ? minimizeApp(id) : restoreFromTaskbar(id))}
                  >
                    <span>{app.icon}</span>
                    <span>{app.name}</span>
                    {isMin && <span style={{ fontSize: '0.7rem' }}>(min)</span>}
                  </button>
                );
              })
            )}
          </div>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--deep-purple)' }}>
            👑 Logged in as {universeConfig.friendName}
          </span>
        </div>
      </div>

      {/* Floating Glass App Window Modal */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            className="os-window-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeApp.name} window`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => minimizeApp(activeApp.id)}
          >
            <motion.div
              className={`os-window ${isMaximized ? 'maximized' : ''}`}
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="os-window-titlebar">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>{activeApp.icon}</span>
                  <span>{activeApp.name}.app</span>
                </span>
                <div className="os-window-controls">
                  <button
                    type="button"
                    className="os-ctrl-btn"
                    onClick={() => minimizeApp(activeApp.id)}
                    aria-label="Minimize window"
                    title="Minimize"
                  >
                    <Minus size={14} />
                  </button>
                  <button
                    type="button"
                    className="os-ctrl-btn"
                    onClick={() => setIsMaximized((m) => !m)}
                    aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
                    title={isMaximized ? 'Restore' : 'Maximize'}
                  >
                    {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  </button>
                  <button
                    type="button"
                    className="os-ctrl-btn close"
                    onClick={() => closeApp(activeApp.id)}
                    aria-label="Close window"
                    title="Close"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="os-window-body">
                {activeApp.id === 'memories' && (
                  <div style={{ textAlign: 'center' }}>
                    <img
                      src={memories[previewPhotoIndex].src}
                      alt={memories[previewPhotoIndex].caption}
                      style={{
                        width: '100%',
                        maxHeight: isMaximized ? 320 : 220,
                        objectFit: 'cover',
                        borderRadius: 16,
                        border: '3px solid #fff',
                        boxShadow: '0 10px 20px rgba(118, 85, 141, 0.18)',
                      }}
                    />
                    <p style={{ fontWeight: 800, margin: '12px 0 14px' }}>
                      {memories[previewPhotoIndex].caption}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                      }}
                    >
                      <button
                        type="button"
                        className="magic-btn-soft"
                        onClick={() =>
                          setPreviewPhotoIndex((i) => (i + 1) % memories.length)
                        }
                      >
                        Next Snap 📸
                      </button>
                      <button
                        type="button"
                        className="magic-btn"
                        onClick={() => {
                          closeApp('memories');
                          onNavigate('memory-museum');
                        }}
                      >
                        Open Memory Museum
                      </button>
                    </div>
                  </div>
                )}

                {activeApp.id === 'love-notes' && (
                  <div style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        padding: 22,
                        borderRadius: 20,
                        background: 'linear-gradient(145deg, #FFF8F0, #F2EAFF)',
                        border: '1.5px solid #ffd4ea',
                        fontSize: '1.08rem',
                        fontWeight: 700,
                        lineHeight: 1.6,
                        marginBottom: 16,
                      }}
                    >
                      “{loveNotes[noteIndex]}”
                    </div>
                    <button
                      type="button"
                      className="magic-btn"
                      onClick={() => setNoteIndex((i) => (i + 1) % loveNotes.length)}
                    >
                      Next Love Note 💌 ({noteIndex + 1}/{loveNotes.length})
                    </button>
                  </div>
                )}

                {activeApp.id === 'music' && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.6rem', marginBottom: 8 }}>🎶</div>
                    <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>
                      {universeConfig.music.title}
                    </h3>
                    <p style={{ margin: '0 0 16px', color: 'var(--text-muted)', fontWeight: 700 }}>
                      Track: <strong>{universeConfig.music.artist}</strong>. Use the floating music
                      widget in the bottom-right corner anytime to play, pause, mute, or adjust the
                      volume!
                    </p>
                    <button
                      type="button"
                      className="magic-btn-soft"
                      onClick={() => minimizeApp('music')}
                    >
                      Minimize to Taskbar ✨
                    </button>
                  </div>
                )}

                {activeApp.id === 'quiz' && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🧠✨</div>
                    <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)' }}>
                      {universeConfig.quiz.title}
                    </h3>
                    <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontWeight: 700 }}>
                      Ready for the Friendship Quiz, Memory Puzzle, Catch the Hearts &amp; Fortune
                      Cookie?
                    </p>
                    <button
                      type="button"
                      className="magic-btn"
                      onClick={() => {
                        closeApp('quiz');
                        onNavigate('fun-zone');
                      }}
                    >
                      Launch Fun Zone Games 🎮
                    </button>
                  </div>
                )}

                {activeApp.id === 'secret-folder' && (
                  <div>
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 18px',
                        display: 'grid',
                        gap: 10,
                      }}
                    >
                      {universeConfig.bestieOS.secretFolderClues.map((clue, idx) => (
                        <li
                          key={idx}
                          style={{
                            padding: '10px 14px',
                            borderRadius: 14,
                            background: '#F2EAFF',
                            fontWeight: 700,
                          }}
                        >
                          {clue}
                        </li>
                      ))}
                    </ul>
                    <div style={{ textAlign: 'center' }}>
                      <button
                        type="button"
                        className="magic-btn"
                        onClick={() => {
                          closeApp('secret-folder');
                          onNavigate('secret-garden');
                        }}
                      >
                        Visit Secret Garden 🌷
                      </button>
                    </div>
                  </div>
                )}

                {activeApp.id === 'birthday-gift' && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 8 }}>🎁🎀</div>
                    <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)' }}>
                      1x VIP Birthday Castle Surprise!
                    </h3>
                    <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontWeight: 700 }}>
                      Your 3-layer pastel cake, balloons, and 3D lavender gift box are waiting!
                    </p>
                    <button
                      type="button"
                      className="magic-btn"
                      onClick={() => {
                        closeApp('birthday-gift');
                        onNavigate('birthday-surprise');
                      }}
                    >
                      Go to Birthday Castle 🏰
                    </button>
                  </div>
                )}

                {activeApp.id === 'funny-generator' && (
                  <div style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        padding: 20,
                        borderRadius: 20,
                        background: 'linear-gradient(145deg, #FFF8F0, #FFD6E7)',
                        border: '1.5px solid #ffd4ea',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        lineHeight: 1.55,
                        marginBottom: 16,
                      }}
                    >
                      {funnyMessages[funnyIndex]}
                    </div>
                    <button type="button" className="magic-btn" onClick={nextFunny}>
                      <Dices size={18} />
                      <span>Generate Funny Message 😂</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
