import React from 'react';
import { masterFeaturesConfig } from '../../config/masterFeaturesConfig';

export default function UniverseFooter() {
  const { endingMessage } = masterFeaturesConfig;
  return (
    <footer className="universe-ending-footer" aria-label="Birthday ending message">
      <div className="clay-card universe-ending-card">
        <div className="section-pill">🌍 Forever Bestie Promise</div>
        <p className="ending-line-1">{endingMessage.line1}</p>
        <h3 className="ending-line-2">{endingMessage.line2}</h3>
        <p className="ending-line-3">{endingMessage.line3}</p>
      </div>
    </footer>
  );
}
