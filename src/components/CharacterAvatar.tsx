import { useState } from 'react';
import { Lock, User } from 'lucide-react';
import type { Student } from '../data/students';

interface CharacterAvatarProps {
  student: Student;
  isHidden?: boolean;
  className?: string;
}

export function CharacterAvatar({
  student,
  isHidden = false,
  className = '',
}: CharacterAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (isHidden) {
    return (
      <div
        className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#162B4D] to-[#0A192F] ${className}`}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#2563EB]/40 bg-[#0F2444] text-[#93C5FD]">
          <Lock className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="mt-3 text-xs font-semibold text-[#94A3B8]">
          بطاقة محمية
        </span>
      </div>
    );
  }

  if (student.avatarUrl && !imgFailed) {
    return (
      <img
        src={student.avatarUrl}
        alt={`صورة ${student.name}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`aspect-square w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#172E52] to-[#0A192F] ${className}`}
    >
      <div
        className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 bg-[#0F2444] font-display text-2xl font-extrabold text-white shadow-inner"
        style={{ borderColor: `${student.accentColor}66` }}
      >
        {student.initials}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#94A3B8]">
        <User className="h-3.5 w-3.5" aria-hidden="true" />
        <span>بدون صورة</span>
      </div>
    </div>
  );
}
