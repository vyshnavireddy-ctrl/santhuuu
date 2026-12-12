import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartHandshake, RefreshCw, X } from 'lucide-react';
import { masterFeaturesConfig } from '../../config/masterFeaturesConfig';

export default function BestieEmergencyButton({ onSparkleBurst }) {
  const messages = masterFeaturesConfig.emergencyMessages;
  const [isOpen, setIsOpen] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const openEmergency = () => {
    setMsgIndex(Math.floor(Math.random() * messages.length));
    setIsOpen(true);
    onSparkleBurst?.();
  };

  const nextMessage = () => {
    setMsgIndex((prev) => (prev + 1) % messages.length);
  };

  return (
    <>
      <motion.button
        type="button"
        className="emergency-float-btn"
        onClick={openEmergency}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Bestie Emergency happiness button"
      >
        <HeartHandshake size={16} />
        <span>BESTIE EMERGENCY 💗</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="os-window-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Bestie Emergency Popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="os-window"
              style={{ maxWidth: 440, textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="os-window-titlebar">
                <span>🚨 Bestie Emergency Alert 💗</span>
                <button
                  type="button"
                  className="os-ctrl-btn close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close emergency popup"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="os-window-body">
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🧸💖✨</div>
                <div
                  key={msgIndex}
                  style={{
                    padding: 18,
                    borderRadius: 20,
                    background: 'linear-gradient(145deg, #FFF8F0, #FFD6E7)',
                    border: '1.5px solid rgba(255, 182, 224, 0.85)',
                    fontWeight: 700,
                    fontSize: '1.08rem',
                    lineHeight: 1.55,
                    marginBottom: 18,
                  }}
                >
                  {messages[msgIndex]}
                </div>
                <button type="button" className="magic-btn" onClick={nextMessage}>
                  <RefreshCw size={16} />
                  <span>Another Happy Message 💕</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
