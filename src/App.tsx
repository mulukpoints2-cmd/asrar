/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Header, type GameState } from './components/Header';
import { SecretsDirectoryView } from './components/SecretsDirectoryView';
import { WelcomePopupModal } from './components/WelcomePopupModal';
import { WelcomeView } from './components/WelcomeView';
import { STUDENTS } from './data/students';
import { playClickSound } from './utils/soundFx';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleNavigate = (nextState: GameState, scrollToBoard = false) => {
    playClickSound(soundEnabled);
    setGameState(nextState);
    if (scrollToBoard) {
      setTimeout(() => {
        const listEl = document.getElementById('secrets-list');
        if (listEl) {
          listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 220);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="game-arena-bg flex min-h-screen flex-col text-[#F8FAFC]">
      <Header gameState={gameState} onNavigate={handleNavigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {gameState === 'TITLE_MENU' ? (
            <motion.div
              key="title-menu"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <WelcomeView
                onStartGame={() => handleNavigate('PLAYING')}
                students={STUDENTS}
              />
            </motion.div>
          ) : (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <SecretsDirectoryView
                students={STUDENTS}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((prev) => !prev)}
                onBackHome={() => handleNavigate('TITLE_MENU')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <WelcomePopupModal
        isOpen={showWelcomePopup}
        onClose={() => {
          playClickSound(soundEnabled);
          setShowWelcomePopup(false);
        }}
        onEnterSecrets={() => {
          setShowWelcomePopup(false);
          handleNavigate('PLAYING');
        }}
      />

      <footer className="border-t border-[#1E3A5F] bg-[#0A192F]/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-[#94A3B8] sm:px-6 lg:px-8">
          <p>لعبة اسرار 2 اعدادي · الصف الثاني الإعدادي</p>
          <button
            type="button"
            onClick={() =>
              handleNavigate(gameState === 'TITLE_MENU' ? 'PLAYING' : 'TITLE_MENU')
            }
            className="cursor-pointer whitespace-nowrap shrink-0 font-bold text-[#F59E0B] transition-colors hover:text-[#FBBF24]"
          >
            {gameState === 'TITLE_MENU' ? 'ادخل ساحة اللعب' : 'ارجع لشاشة البداية'}
          </button>
        </div>
      </footer>
    </div>
  );
}
