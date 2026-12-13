import { ArrowLeft, Lock, Play } from 'lucide-react';
import type { Student } from '../data/students';
import { CharacterAvatar } from './CharacterAvatar';

interface WelcomeViewProps {
  onStartGame: () => void;
  students: Student[];
}

export function WelcomeView({ onStartGame, students }: WelcomeViewProps) {
  const previewPlayers = students.filter((s) => s.isHighlightedSecret).slice(0, 3);

  return (
    <section
      aria-labelledby="welcome-heading"
      className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      {/* Game Title Menu Split */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Welcome & Play CTA Panel */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#1E3A5F] bg-[#112240] p-7 shadow-xl sm:p-10 lg:col-span-6">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#94A3B8]">
              <span>لعبة اسرار 2 اعدادي</span>
              <span aria-hidden="true">·</span>
              <span>الصف الثاني الإعدادي</span>
            </div>

            <div className="space-y-4">
              <h1
                id="welcome-heading"
                className="font-display text-5xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-6xl text-balance"
              >
                مرحبا بك!
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#CBD5E1] sm:text-xl">
                جاهز تدخل قسم اسرار الصف الثاني الاعدادي؟ اختار كارت كل واحد من أصحابك واضغط <strong className="text-[#F59E0B]">كشف</strong> وشوف المستخبي!
              </p>
            </div>

            {/* Quick Game Rules */}
            <div className="space-y-2.5 pt-2 text-sm text-[#94A3B8]">
              <p>01. كل لاعب ليه كارت خاص بيه في ساحة اللعب.</p>
              <p>02. اضغط كشف عشان تشوف سر كل كارت فوراً.</p>
              <p>03. كروت الشرفاء محمية ومخفية بكلمة سر سرية.</p>
            </div>
          </div>

          <div className="mt-10 border-t border-[#1E3A5F] pt-6">
            <button
              type="button"
              onClick={onStartGame}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#F59E0B] px-7 py-4 text-base font-extrabold text-[#0A192F] shadow-[0_5px_0_#B45309] transition-all duration-150 hover:bg-[#FBBF24] active:translate-y-[2px] active:shadow-[0_3px_0_#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#112240] sm:w-auto min-h-[54px] whitespace-nowrap shrink-0"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>ابدأ اللعب — ادخل قسم اسرار 2 اعدادي</span>
              <ArrowLeft
                className="h-5 w-5 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Playable Deck Preview Grid */}
        <div className="rounded-3xl border-2 border-[#1E3A5F] bg-[#0F2444]/85 p-5 sm:p-7 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span>معاينة كروت اللاعبين</span>
            <span className="font-mono tabular-nums text-[#F59E0B]">
              {String(students.length).padStart(2, '0')} كروت
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {previewPlayers.map((player) => (
              <div
                key={player.id}
                className="overflow-hidden rounded-2xl border border-[#233E66] bg-[#112240]"
              >
                <CharacterAvatar
                  student={player}
                  className="h-36 sm:h-44"
                />
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="font-display text-sm font-bold text-white truncate">
                    {player.name}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                    #{player.rollNumber}
                  </span>
                </div>
              </div>
            ))}

            {/* Mystery Locked Cards */}
            {['#01', '#07'].map((lockedRoll) => (
              <div
                key={lockedRoll}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2563EB]/40 bg-[#112240]"
              >
                <div className="flex h-36 sm:h-44 flex-col items-center justify-center bg-gradient-to-b from-[#162B4D] to-[#0A192F] p-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/40 bg-[#0F2444] text-[#93C5FD]">
                    <Lock className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-[#93C5FD]">
                    كروت الشرفاء
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="font-display text-sm font-bold text-[#CBD5E1]">
                    مخفية بكلمة سر
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {lockedRoll}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Width Game Summary Strip */}
      <div className="mt-8 grid grid-cols-1 divide-y divide-[#1E3A5F] rounded-2xl border-2 border-[#1E3A5F] bg-[#112240] sm:grid-cols-3 sm:divide-y-0 sm:divide-x sm:divide-x-reverse">
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#94A3B8]">عدد اللاعبين في الجولة</p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white">
            {String(students.length).padStart(2, '0')} لاعبين
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#94A3B8]">صور اللاعبين</p>
          <p className="mt-1.5 font-display text-xl font-bold text-[#F59E0B]">
            صور حقيقية داخل الكروت
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#94A3B8]">وضع الحماية</p>
          <p className="mt-1.5 font-display text-xl font-bold text-[#10B981]">
            كروت الشرفاء مقفولة بكلمة سر
          </p>
        </div>
      </div>
    </section>
  );
}
