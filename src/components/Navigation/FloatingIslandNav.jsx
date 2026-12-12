import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

const NAV_ITEMS = [
  { id: 'fairyland', label: 'Fairyland', icon: '🧚‍♀️' },
  { id: 'bestie-os', label: 'Bestie OS', icon: '💻' },
  { id: 'memory-museum', label: 'Memory Museum', icon: '📸' },
  { id: 'constellation', label: 'Constellation', icon: '🌌' },
  { id: 'fun-zone', label: 'Fun Zone', icon: '🎮' },
  { id: 'secret-garden', label: 'Secret Garden', icon: '🌷' },
  { id: 'bestie-letter', label: 'Bestie Letter', icon: '💌' },
  { id: 'cute-toybox', label: 'Cute Toybox', icon: '🧸' },
  { id: 'love-moods', label: 'Love & Moods', icon: '☁️' },
  { id: 'dream-worlds', label: 'Dream Worlds', icon: '🪐' },
  { id: 'birthday-surprise', label: 'Birthday Castle', icon: '🏰' },
];

export default function FloatingIslandNav({
  activeSection,
  onSelectSection,
  onGoBack,
  canGoBack,
  onReturnWelcome,
}) {
  return (
    <header className="island-header">
      <div className="island-brand-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <div className="island-logo">
            <span>🎀</span>
            <span>{universeConfig.websiteTitle}</span>
          </div>
          {canGoBack && (
            <button
              type="button"
              className="magic-btn-soft"
              onClick={onGoBack}
              style={{ padding: '6px 13px', fontSize: '0.82rem' }}
              aria-label="Go back to previous island"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          )}
        </div>

        <button
          type="button"
          className="magic-btn-soft"
          onClick={onReturnWelcome}
          style={{ padding: '6px 14px', fontSize: '0.82rem' }}
        >
          ✨ Welcome Page
        </button>
      </div>

      <nav className="island-nav-dock" aria-label="Floating 3D Island Navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`island-world-btn ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ y: 1, scale: 0.97 }}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
    </header>
  );
}
