import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RotateCcw,
  Search,
  ShieldCheck,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { Student } from '../data/students';
import {
  playClickSound,
  playErrorSound,
  playRevealHighlightSound,
  playRevealHonorableSound,
  playUnlockSound,
} from '../utils/soundFx';
import { CharacterAvatar } from './CharacterAvatar';

interface SecretsDirectoryViewProps {
  students: Student[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
}

const HONORABLE_UNLOCK_CODE = 'youssef888';

function normalizeArabicText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

export function SecretsDirectoryView({
  students,
  soundEnabled,
  onToggleSound,
  onBackHome,
}: SecretsDirectoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // Honorable students (!isHighlightedSecret) are hidden until unlocked with password
  const [honorableUnlocked, setHonorableUnlocked] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [pendingRevealStudent, setPendingRevealStudent] = useState<Student | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPasswordText, setShowPasswordText] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const filteredStudents = useMemo(() => {
    const normalizedQuery = normalizeArabicText(searchQuery);
    if (!normalizedQuery) return students;
    return students.filter((student) => {
      const isHiddenHonorable = !student.isHighlightedSecret && !honorableUnlocked;
      if (isHiddenHonorable) return false;
      return normalizeArabicText(student.name).includes(normalizedQuery);
    });
  }, [searchQuery, students, honorableUnlocked]);

  const visibleForRevealAll = useMemo(
    () =>
      students.filter(
        (student) => student.isHighlightedSecret || honorableUnlocked
      ),
    [students, honorableUnlocked]
  );

  const revealedCount = useMemo(
    () => students.filter((s) => Boolean(revealedIds[s.id])).length,
    [revealedIds, students]
  );

  const allVisibleRevealed = useMemo(
    () =>
      visibleForRevealAll.length > 0 &&
      visibleForRevealAll.every((student) => Boolean(revealedIds[student.id])),
    [revealedIds, visibleForRevealAll]
  );

  const openPasswordPrompt = (targetStudent: Student | null = null) => {
    playClickSound(soundEnabled);
    setPendingRevealStudent(targetStudent);
    setPasswordInput('');
    setPasswordError('');
    setShowPasswordText(false);
    setPasswordModalOpen(true);
  };

  const handleRevealStudent = (student: Student) => {
    if (!student.isHighlightedSecret && !honorableUnlocked) {
      openPasswordPrompt(student);
      return;
    }

    if (student.isHighlightedSecret) {
      playRevealHighlightSound(soundEnabled);
    } else {
      playRevealHonorableSound(soundEnabled);
    }

    setRevealedIds((prev) => ({ ...prev, [student.id]: true }));
    setSelectedStudent(student);
  };

  const handleToggleRevealAll = () => {
    if (allVisibleRevealed) {
      playClickSound(soundEnabled);
      setRevealedIds({});
      return;
    }
    playRevealHighlightSound(soundEnabled);
    const next: Record<string, boolean> = { ...revealedIds };
    for (const student of visibleForRevealAll) {
      next[student.id] = true;
    }
    setRevealedIds(next);
  };

  const handleResetGame = () => {
    playClickSound(soundEnabled);
    setRevealedIds({});
    setSelectedStudent(null);
    setSearchQuery('');
  };

  const handleLockHonorable = () => {
    playClickSound(soundEnabled);
    setHonorableUnlocked(false);
    setRevealedIds((prev) => {
      const next: Record<string, boolean> = {};
      for (const student of students) {
        if (student.isHighlightedSecret && prev[student.id]) {
          next[student.id] = true;
        }
      }
      return next;
    });
    if (selectedStudent && !selectedStudent.isHighlightedSecret) {
      setSelectedStudent(null);
    }
  };

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwordInput.trim() === HONORABLE_UNLOCK_CODE) {
      playUnlockSound(soundEnabled);
      setHonorableUnlocked(true);
      setPasswordModalOpen(false);
      setPasswordInput('');
      setPasswordError('');
      if (pendingRevealStudent) {
        setRevealedIds((prev) => ({ ...prev, [pendingRevealStudent.id]: true }));
        setSelectedStudent(pendingRevealStudent);
        setPendingRevealStudent(null);
      }
    } else {
      playErrorSound(soundEnabled);
      setPasswordError('كلمة السر غلط! جرّب تاني.');
    }
  };

  useEffect(() => {
    if (!selectedStudent && !passwordModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStudent(null);
        setPasswordModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStudent, passwordModalOpen]);

  return (
    <section
      aria-labelledby="secrets-heading"
      className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      {/* Game HUD Header Card */}
      <div className="rounded-3xl border-2 border-[#1E3A5F] bg-[#112240] p-6 shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="font-display text-lg font-extrabold text-[#F59E0B]">
              مرحبا بك في ساحة اللعب!
            </p>
            <h1
              id="secrets-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-balance"
            >
              كشف الاسرار — الصف الثاني الاعدادي
            </h1>
            <p className="text-sm text-[#94A3B8]">
              اضغط على زرار <strong className="text-white">كشف</strong> تحت أي كارت عشان تشوف السر.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-3.5 py-2.5 text-xs font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[42px]"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>الصوت: شغال</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                  <span>الصوت: مكتوم</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-4 py-2.5 text-xs font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[42px]"
            >
              رجوع للبداية
            </button>
          </div>
        </div>

        {/* Game Score & Controls Bar */}
        <div className="mt-6 flex flex-col gap-4 border-t border-[#1E3A5F] pt-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Search + Score Meter */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="دور على اسم صاحبك..."
                aria-label="دور على اسم صاحبك"
                className="w-full rounded-xl border border-[#233E66] bg-[#0A192F] py-2.5 pr-10 pl-4 text-sm text-white placeholder:text-[#64748B] transition-colors duration-150 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25 min-h-[42px]"
              />
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-[#CBD5E1]">
              <span className="font-mono tabular-nums">
                المكشوف: {String(revealedCount).padStart(2, '0')} /{' '}
                {String(students.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#475569]">
                ·
              </span>
              <span className={honorableUnlocked ? 'text-[#10B981]' : 'text-[#93C5FD]'}>
                {honorableUnlocked ? 'الشرفاء: مفتوحين' : 'الشرفاء: مقفولين'}
              </span>
            </div>
          </div>

          {/* Game Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            {honorableUnlocked ? (
              <button
                type="button"
                onClick={handleLockHonorable}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-4 py-2 text-xs font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[42px]"
              >
                <Lock className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                <span>قفل أسماء الشرفاء</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPasswordPrompt(null)}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-[0_3px_0_#1E40AF] transition-all duration-150 hover:bg-[#3B82F6] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] min-h-[42px]"
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                <span>كشف أسماء الشرفاء</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleRevealAll}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#1E3A5F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[42px]"
            >
              {allVisibleRevealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  <span>إخفاء الكروت</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  <span>كشف الكل</span>
                </>
              )}
            </button>

            {revealedCount > 0 && (
              <button
                type="button"
                onClick={handleResetGame}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-3.5 py-2 text-xs font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[42px]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>إعادة اللعب</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Round Victory Banner when all 8 cards are revealed */}
      {revealedCount === students.length && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#10B981]/50 bg-[#064E3B]/45 px-6 py-4"
        >
          <div className="flex items-center gap-3">
            <Trophy className="h-6 w-6 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <div>
              <p className="font-display text-lg font-extrabold text-white">
                عاش! كشفت كل كروت الشلة!
              </p>
              <p className="text-xs text-[#A7F3D0]">
                تم فتح كل الأسرار بنجاح ({String(students.length).padStart(2, '0')} / {String(students.length).padStart(2, '0')})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetGame}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#10B981] px-4 py-2 text-xs font-extrabold text-[#052E16] transition-colors duration-150 hover:bg-[#34D399] min-h-[40px]"
          >
            العب جولة تانية
          </button>
        </motion.div>
      )}

      {/* Character Cards Grid */}
      <div id="secrets-list" className="mt-8">
        {filteredStudents.length === 0 ? (
          <div className="rounded-3xl border-2 border-[#1E3A5F] bg-[#112240] p-12 text-center">
            <p className="font-display text-xl font-extrabold text-white">
              مفيش حد بالاسم ده ظاهر دلوقتي
            </p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {honorableUnlocked
                ? 'جرب تكتب الاسم بطريقة تانية أو اعرض كل الكروت.'
                : 'ممكن يكون الاسم ده من الشرفاء المخفيين! افتح كلمة السر أو اعرض كل الكروت.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#0A192F] transition-colors duration-150 hover:bg-[#FBBF24] min-h-[42px]"
            >
              اعرض كل الكروت
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredStudents.map((student) => {
              const isHiddenHonorable = !student.isHighlightedSecret && !honorableUnlocked;
              const isRevealed = !isHiddenHonorable && Boolean(revealedIds[student.id]);

              return (
                <article
                  key={student.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-3xl border-2 bg-[#112240] transition-transform duration-150 hover:-translate-y-1 ${
                    isRevealed && student.isHighlightedSecret
                      ? 'border-[#F59E0B]'
                      : isRevealed
                        ? 'border-[#10B981]/60'
                        : 'border-[#1E3A5F]'
                  }`}
                >
                  <div>
                    {/* Character Portrait Container */}
                    <div className="relative overflow-hidden border-b border-[#1E3A5F]">
                      <CharacterAvatar
                        student={student}
                        isHidden={isHiddenHonorable}
                      />

                      {/* Card Index Tag (Unboxed clean overlay with scrim) */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#0A192F]/80 to-transparent p-3">
                        <span className="font-mono text-xs font-bold tabular-nums text-white/90">
                          #{student.rollNumber}
                        </span>
                        <span className="text-[11px] font-bold text-[#CBD5E1]">
                          {isHiddenHonorable
                            ? 'مقفول'
                            : isRevealed
                              ? 'تم الكشف'
                              : 'جاهز'}
                        </span>
                      </div>
                    </div>

                    {/* Player Name & Reveal Box */}
                    <div className="p-5">
                      <h2 className="font-display text-xl font-extrabold text-white">
                        {isHiddenHonorable ? 'شخصية شريفة مخفية' : student.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[#94A3B8]">
                        {isHiddenHonorable
                          ? 'مقفل بكلمة سر · 2 إعدادي'
                          : 'لاعب 2 إعدادي · كشف الأسرار'}
                      </p>

                      {isRevealed && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className={`mt-4 rounded-2xl p-4 text-center ${
                            student.isHighlightedSecret
                              ? 'bg-[#0A192F]'
                              : 'bg-[#064E3B]/35'
                          }`}
                        >
                          {student.isHighlightedSecret ? (
                            <p className="font-display text-4xl font-extrabold tracking-tight text-[#F59E0B]">
                              {student.secretText}
                            </p>
                          ) : (
                            <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#6EE7B7]">
                              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{student.secretText}</span>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-5 pb-5">
                    {isHiddenHonorable ? (
                      <button
                        type="button"
                        onClick={() => handleRevealStudent(student)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#2563EB]/50 bg-[#0F2444] px-4 py-2.5 text-sm font-bold text-[#93C5FD] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[44px]"
                      >
                        <KeyRound className="h-4 w-4" aria-hidden="true" />
                        <span>افتح بكلمة السر</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRevealStudent(student)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-extrabold text-[#0A192F] shadow-[0_3px_0_#B45309] transition-all duration-150 hover:bg-[#FBBF24] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-h-[44px]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>كشف</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Password Modal for Unlocking Honorable Names */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="password-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/75 p-4 backdrop-blur-sm"
          onClick={() => setPasswordModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-3xl border-2 border-[#1E3A5F] bg-[#112240] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2563EB]/40 bg-[#0F2444] text-[#93C5FD]"
                  aria-hidden="true"
                >
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#94A3B8]">
                    مهمة سرية · كروت الشرفاء
                  </p>
                  <h2
                    id="password-modal-title"
                    className="mt-0.5 font-display text-xl font-extrabold text-white"
                  >
                    اكتب كلمة السر
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                aria-label="إغلاق النافذة"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#334155] text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              أسماء وصور الشرفاء مقفولة حالياً. اكتب كلمة السر عشان تفتح الكروت المخفية وتكشفها.
            </p>

            <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="honorable-password-input"
                  className="block text-xs font-bold text-[#94A3B8]"
                >
                  كلمة السر
                </label>
                <div className="relative mt-2">
                  <input
                    id="honorable-password-input"
                    type={showPasswordText ? 'text' : 'password'}
                    dir="ltr"
                    autoFocus
                    value={passwordInput}
                    onChange={(event) => {
                      setPasswordInput(event.target.value);
                      if (passwordError) setPasswordError('');
                    }}
                    placeholder="اكتب كلمة السر هنا..."
                    className="w-full rounded-xl border border-[#334155] bg-[#0A192F] py-3 pr-4 pl-11 text-left font-mono text-sm text-white placeholder:text-right placeholder:font-sans placeholder:text-[#64748B] focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25 min-h-[46px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordText((prev) => !prev)}
                    aria-label={showPasswordText ? 'إخفاء كلمة السر' : 'إظهار كلمة السر'}
                    className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#94A3B8] hover:text-white"
                  >
                    {showPasswordText ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <p role="alert" className="mt-2 text-xs font-bold text-[#F87171]">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl border border-[#334155] bg-[#0F2444] px-4 py-2.5 text-xs font-bold text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] min-h-[42px]"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#0A192F] shadow-[0_3px_0_#B45309] transition-all duration-150 hover:bg-[#FBBF24] active:translate-y-[1px] min-h-[42px]"
                >
                  فتح الكروت
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Big Game Reveal Modal for Selected Student */}
      {selectedStudent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedStudent(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-3xl border-2 border-[#1E3A5F] bg-[#112240] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Bar inside Modal */}
            <div className="flex items-center justify-between border-b border-[#1E3A5F] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold tabular-nums text-[#F59E0B]">
                  #{selectedStudent.rollNumber}
                </span>
                <h2
                  id="student-modal-title"
                  className="font-display text-xl font-extrabold text-white"
                >
                  {selectedStudent.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="إغلاق النافذة"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#334155] text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mx-auto w-36 overflow-hidden rounded-2xl border-2 border-[#233E66] shadow-lg">
                <CharacterAvatar student={selectedStudent} />
              </div>

              <div
                className={`mt-6 rounded-2xl p-6 text-center ${
                  selectedStudent.isHighlightedSecret
                    ? 'bg-[#0A192F]'
                    : 'bg-[#064E3B]/35'
                }`}
              >
                <p className="text-xs font-semibold text-[#94A3B8]">
                  نتيجة الكشف
                </p>

                {selectedStudent.isHighlightedSecret ? (
                  <div className="mt-3 space-y-1">
                    <p className="font-display text-lg font-bold text-[#CBD5E1]">
                      {selectedStudent.name}
                    </p>
                    <p className="font-display text-6xl font-extrabold leading-tight tracking-tight text-[#F59E0B] sm:text-7xl">
                      {selectedStudent.secretText}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-col items-center gap-2.5">
                    <ShieldCheck className="h-10 w-10 text-[#10B981]" aria-hidden="true" />
                    <p className="font-display text-2xl font-extrabold text-[#6EE7B7]">
                      {selectedStudent.secretText}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#F59E0B] px-6 py-2.5 text-xs font-extrabold text-[#0A192F] shadow-[0_3px_0_#B45309] transition-all hover:bg-[#FBBF24] active:translate-y-[1px] min-h-[42px]"
                >
                  تمام!
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
