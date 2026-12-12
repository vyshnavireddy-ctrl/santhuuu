import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, RotateCcw, X } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

export default function MemoryMuseum({ notify }) {
  const { memories } = universeConfig;
  const [activeIndex, setActiveIndex] = useState(null);
  const [showDetails, setShowDetails] = useState(true);
  const [layoutVersion, setLayoutVersion] = useState(0);
  const [topCardId, setTopCardId] = useState(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % memories.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i - 1 + memories.length) % memories.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, memories.length]);

  const handleResetLayout = () => {
    setLayoutVersion((v) => v + 1);
    setTopCardId(null);
    notify?.('Scrapbook photo wall layout reset! 📸', '✨');
  };

  const activeMemory = activeIndex !== null ? memories[activeIndex] : null;

  return (
    <section className="section-stage" aria-label="Memory Museum photo gallery">
      <div className="section-header">
        <span className="section-pill">📸 Interactive Scrapbook Wall</span>
        <h2 className="section-title">Memory Museum</h2>
        <p className="section-subtitle">
          Drag &amp; rearrange the Polaroids on the wall, or click any photo to open its memory
          story! Edit photos in <code>src/config/universeConfig.js</code>.
        </p>
      </div>

      <div className="glass-card scrapbook-toolbar">
        <span style={{ fontWeight: 800, color: 'var(--deep-purple)', fontSize: '0.92rem' }}>
          ✨ Drag Polaroids freely · Tap to enlarge
        </span>
        <button type="button" className="magic-btn-soft" onClick={handleResetLayout}>
          <RotateCcw size={15} />
          <span>Reset Layout</span>
        </button>
      </div>

      <div className="polaroid-grid" key={layoutVersion}>
        {memories.map((memory, idx) => (
          <motion.div
            key={`${layoutVersion}-${memory.id}`}
            className="polaroid-card"
            drag
            dragMomentum={false}
            dragElastic={0.14}
            initial={{ opacity: 0, y: 18, rotate: memory.rotation }}
            animate={{ opacity: 1, y: 0, rotate: memory.rotation }}
            whileHover={{
              rotate: 0,
              y: -8,
              scale: 1.03,
              boxShadow: '0 26px 46px rgba(118, 85, 141, 0.28)',
            }}
            whileDrag={{ scale: 1.06, rotate: 0, zIndex: 40 }}
            onDragStart={() => {
              didDragRef.current = true;
              setTopCardId(memory.id);
            }}
            onDragEnd={() => {
              setTimeout(() => {
                didDragRef.current = false;
              }, 120);
            }}
            onClick={() => {
              if (!didDragRef.current) {
                setActiveIndex(idx);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIndex(idx);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View memory: ${memory.caption}`}
            style={{
              zIndex: topCardId === memory.id ? 20 : 1,
            }}
          >
            <span className="polaroid-tape" aria-hidden="true" />
            <div className="polaroid-img-wrap">
              <img src={memory.src} alt={memory.caption} loading="lazy" />
            </div>
            <p className="polaroid-caption">{memory.caption}</p>
            <p className="polaroid-date">{memory.date}</p>
            <span className="polaroid-sticker" aria-hidden="true">
              {memory.sticker}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Large Photo Viewer + Memory Details Popup */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            className="os-window-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Polaroid image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="os-window"
              style={{ maxWidth: 560, padding: 20 }}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 12,
                  gap: 8,
                }}
              >
                <span className="section-pill" style={{ marginBottom: 0 }}>
                  {activeMemory.sticker} {activeMemory.date}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="os-ctrl-btn"
                    onClick={() => setShowDetails((s) => !s)}
                    aria-label="Toggle memory details"
                    title="Memory details"
                  >
                    <Info size={15} />
                  </button>
                  <button
                    type="button"
                    className="os-ctrl-btn close"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close photo viewer"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: '#F2EAFF',
                  border: '4px solid #fff',
                  boxShadow: '0 12px 26px rgba(118, 85, 141, 0.18)',
                }}
              >
                <img
                  src={activeMemory.src}
                  alt={activeMemory.caption}
                  style={{
                    width: '100%',
                    maxHeight: 380,
                    objectFit: 'cover',
                    objectPosition: 'center 22%',
                    display: 'block',
                  }}
                />
              </div>

              <h3
                style={{
                  margin: '14px 0 6px',
                  fontFamily: 'var(--font-hand)',
                  fontSize: '1.88rem',
                  color: 'var(--text-main)',
                }}
              >
                {activeMemory.caption}
              </h3>

              {showDetails && (
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 16,
                    background: 'rgba(242, 234, 255, 0.72)',
                    marginBottom: 16,
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    lineHeight: 1.5,
                  }}
                >
                  <div>📝 {activeMemory.note}</div>
                  <div style={{ fontSize: '0.82rem', marginTop: 4, color: 'var(--deep-purple)' }}>
                    Memory #{activeIndex + 1} of {memories.length} · Sticker {activeMemory.sticker}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <button
                  type="button"
                  className="magic-btn-soft"
                  onClick={() =>
                    setActiveIndex((i) => (i - 1 + memories.length) % memories.length)
                  }
                >
                  <ChevronLeft size={17} />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className="magic-btn-soft"
                  onClick={() => setActiveIndex((i) => (i + 1) % memories.length)}
                >
                  <span>Next</span>
                  <ChevronRight size={17} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
