import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

export default function WelcomeScreen({ onEnter }) {
  const { welcome } = universeConfig;

  return (
    <main className="welcome-screen">
      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="welcome-3d-ornament welcome-orb-left" aria-hidden="true" />
        <div className="welcome-3d-ornament welcome-orb-right" aria-hidden="true" />

        <div className="welcome-crown" aria-hidden="true">
          🎀
        </div>

        <div>
          <span className="section-pill">{welcome.badge}</span>
        </div>

        <h1 className="welcome-headline">{welcome.headline}</h1>
        <p className="welcome-subtitle">{welcome.subtitle}</p>

        <motion.button
          type="button"
          className="enter-glow-btn"
          onClick={onEnter}
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.97 }}
        >
          <Sparkles size={20} />
          <span>{welcome.enterButtonText}</span>
        </motion.button>

        <p
          style={{
            marginTop: 22,
            marginBottom: 0,
            fontSize: '0.86rem',
            fontWeight: 700,
            color: 'var(--text-muted)',
          }}
        >
          Made with pastel clouds, 3D sparkles &amp; bestie love 💜
        </p>
      </motion.div>
    </main>
  );
}
