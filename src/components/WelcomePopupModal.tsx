import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomePopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnterSecrets: () => void;
}

const WELCOME_POPUP_IMAGE =
  '/assets/aistudio/file_00000000632082118db33c2ec98d9b5c_c5d81679.png';

export function WelcomePopupModal({
  isOpen,
  onClose,
  onEnterSecrets,
}: WelcomePopupModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#F59E0B]/70 bg-[#112240] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#1E3A5F] px-6 py-4">
          <span className="text-xs font-bold text-[#94A3B8]">
            اسرار 2 اعدادي
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق صندوق الترحيب"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#334155] text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Popup Content */}
        <div className="p-6 text-center sm:p-8">
          <h2
            id="entry-popup-title"
            className="font-display text-4xl font-extrabold tracking-tight text-[#F59E0B] sm:text-5xl"
          >
            مرحبا بك!
          </h2>

          <div className="mx-auto mt-5 w-56 overflow-hidden rounded-2xl border-2 border-[#233E66] bg-[#0A192F] shadow-lg sm:w-64">
            {!imageError ? (
              <img
                src={WELCOME_POPUP_IMAGE}
                alt="صورة ترحيب اسرار 2 اعدادي"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center bg-[#0F2444] p-6 text-sm font-bold text-[#CBD5E1]">
                مرحبا بك في اسرار 2 اعدادي
              </div>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1]">
            أهلاً بيك في لعبة كشف أسرار الصف الثاني الإعدادي!
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onEnterSecrets}
              className="w-full cursor-pointer whitespace-nowrap rounded-2xl bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#0A192F] shadow-[0_4px_0_#B45309] transition-all duration-150 hover:bg-[#FBBF24] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[46px]"
            >
              ادخل قسم الأسرار
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full cursor-pointer whitespace-nowrap rounded-2xl border border-[#334155] bg-[#0F2444] px-5 py-3 text-sm font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[46px]"
            >
              تمام، كمل
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
