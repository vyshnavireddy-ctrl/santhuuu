import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { universeConfig } from './config/universeConfig';
import MagicalBackdrop from './components/Atmosphere/MagicalBackdrop';
import CursorTrail from './components/Atmosphere/CursorTrail';
import ConfettiBurst from './components/Atmosphere/ConfettiBurst';
import ToastNotification from './components/UI/ToastNotification';
import FloatingMusicPlayer from './components/UI/FloatingMusicPlayer';
import BestieEmergencyButton from './components/UI/BestieEmergencyButton';
import UniverseFooter from './components/UI/UniverseFooter';
import PasswordGate from './components/WelcomeScreen/PasswordGate';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';
import FloatingIslandNav from './components/Navigation/FloatingIslandNav';
import Fairyland from './components/Sections/Fairyland';
import BestieOS from './components/Sections/BestieOS';
import MemoryMuseum from './components/Sections/MemoryMuseum';
import MemoryConstellation from './components/Sections/MemoryConstellation';
import FunZone from './components/Sections/FunZone';
import SecretGarden from './components/Sections/SecretGarden';
import BestieLetter from './components/Sections/BestieLetter';
import CuteToyboxHub from './components/Sections/CuteToyboxHub';
import LoveMoodsHub from './components/Sections/LoveMoodsHub';
import DreamWorldsHub from './components/Sections/DreamWorldsHub';
import BirthdaySurprise from './components/Sections/BirthdaySurprise';

export default function App() {
  // Always starts locked on every load/refresh so PasswordGate is shown first
  const [isGateUnlocked, setIsGateUnlocked] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState('fairyland');
  const [navHistory, setNavHistory] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [burstKey, setBurstKey] = useState(0);

  const notify = useCallback((message, icon = '✨') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const triggerSparkleBurst = useCallback(() => {
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleGateUnlock = () => {
    setIsGateUnlocked(true);
    triggerSparkleBurst();
    notify(`Welcome, ${universeConfig.friendName}! Your universe is unlocked! 💕`, '🔓');
  };

  const handleEnterUniverse = () => {
    setHasEntered(true);
    setActiveSection('fairyland');
    setNavHistory([]);
    triggerSparkleBurst();
    notify(`Welcome to Fairyland, ${universeConfig.friendName}! 💗`, '🎀');
  };

  const navigateTo = useCallback(
    (nextSection) => {
      if (!isGateUnlocked || !hasEntered) return;
      if (nextSection === activeSection) return;
      setNavHistory((prev) => [...prev.slice(-8), activeSection]);
      setActiveSection(nextSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSection, hasEntered, isGateUnlocked]
  );

  const handleGoBack = () => {
    if (navHistory.length === 0) return;
    const prevSection = navHistory[navHistory.length - 1];
    setNavHistory((prev) => prev.slice(0, -1));
    setActiveSection(prevSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'fairyland':
        return (
          <Fairyland
            onNavigate={navigateTo}
            onSparkleBurst={triggerSparkleBurst}
            notify={notify}
          />
        );
      case 'bestie-os':
        return <BestieOS onNavigate={navigateTo} notify={notify} />;
      case 'memory-museum':
        return <MemoryMuseum notify={notify} />;
      case 'constellation':
        return (
          <MemoryConstellation
            onSparkleBurst={triggerSparkleBurst}
            notify={notify}
          />
        );
      case 'fun-zone':
        return <FunZone onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      case 'secret-garden':
        return <SecretGarden onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      case 'bestie-letter':
        return (
          <BestieLetter
            onGoBack={handleGoBack}
            canGoBack={navHistory.length > 0}
            onSparkleBurst={triggerSparkleBurst}
            notify={notify}
          />
        );
      case 'cute-toybox':
        return <CuteToyboxHub onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      case 'love-moods':
        return <LoveMoodsHub onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      case 'dream-worlds':
        return <DreamWorldsHub onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      case 'birthday-surprise':
        return <BirthdaySurprise onSparkleBurst={triggerSparkleBurst} notify={notify} />;
      default:
        return (
          <Fairyland
            onNavigate={navigateTo}
            onSparkleBurst={triggerSparkleBurst}
            notify={notify}
          />
        );
    }
  };

  return (
    <div className="universe-shell">
      <MagicalBackdrop />
      <CursorTrail />
      <ConfettiBurst burstKey={burstKey} />
      <ToastNotification toasts={toasts} />

      {!isGateUnlocked ? (
        <PasswordGate onUnlockSuccess={handleGateUnlock} />
      ) : !hasEntered ? (
        <WelcomeScreen onEnter={handleEnterUniverse} />
      ) : (
        <>
          <FloatingIslandNav
            activeSection={activeSection}
            onSelectSection={navigateTo}
            onGoBack={handleGoBack}
            canGoBack={navHistory.length > 0}
            onReturnWelcome={() => setHasEntered(false)}
          />
          <main className="universe-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
            <UniverseFooter />
          </main>
        </>
      )}

      {/* Keep music & emergency button hidden until password gate is unlocked */}
      {isGateUnlocked && hasEntered && (
        <BestieEmergencyButton onSparkleBurst={triggerSparkleBurst} />
      )}
      {isGateUnlocked && <FloatingMusicPlayer notify={notify} />}
    </div>
  );
}
