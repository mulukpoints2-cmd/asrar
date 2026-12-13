import { Gamepad2 } from 'lucide-react';

export type GameState = 'TITLE_MENU' | 'PLAYING';

interface HeaderProps {
  gameState: GameState;
  onNavigate: (state: GameState, scrollToBoard?: boolean) => void;
}

export function Header({ gameState, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1E3A5F] bg-[#0A192F]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Game Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('TITLE_MENU')}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Gamepad2 className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
          <span>اسرار 2 اعدادي</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#94A3B8]"
        >
          <button
            type="button"
            onClick={() => onNavigate('TITLE_MENU')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded ${
              gameState === 'TITLE_MENU'
                ? 'text-white underline decoration-[#F59E0B] decoration-2 underline-offset-8'
                : 'hover:text-white hover:underline hover:underline-offset-8'
            }`}
          >
            شاشة البداية
          </button>
          <button
            type="button"
            onClick={() => onNavigate('PLAYING')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded ${
              gameState === 'PLAYING'
                ? 'text-white underline decoration-[#F59E0B] decoration-2 underline-offset-8'
                : 'hover:text-white hover:underline hover:underline-offset-8'
            }`}
          >
            ساحة اللعب
          </button>
          <button
            type="button"
            onClick={() => onNavigate('PLAYING', true)}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
          >
            كروت الأسرار
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {gameState === 'TITLE_MENU' ? (
            <button
              type="button"
              onClick={() => onNavigate('PLAYING')}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-extrabold text-[#0A192F] shadow-[0_3px_0_#B45309] transition-all duration-150 hover:bg-[#FBBF24] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F] min-h-[40px]"
            >
              ابدأ اللعب
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('TITLE_MENU')}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#112240] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#1E3A5F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[40px]"
            >
              شاشة البداية
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
