export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  initials: string;
  grade: string;
  secretText: string;
  isHighlightedSecret: boolean;
  avatarUrl?: string;
  accentColor: string;
}

export const STUDENTS: Student[] = [
  {
    id: 'youssef-mohamed',
    rollNumber: '01',
    name: 'يوسف محمد',
    initials: 'ي م',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'رجل شريف لم يثبت شيء',
    isHighlightedSecret: false,
    avatarUrl: '/assets/aistudio/IMG-20261201-WA0009_4__edit_21392750190172_523f4876.jpg',
    accentColor: '#10B981',
  },
  {
    id: 'eyad-saad',
    rollNumber: '02',
    name: 'اياد سعد',
    initials: 'ا س',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'رجل شريف لم يثبت شيء',
    isHighlightedSecret: false,
    avatarUrl: '/assets/aistudio/IMG_20261213_212516_558d9c6a.jpg',
    accentColor: '#EF4444',
  },
  {
    id: 'rayan-ibrahim',
    rollNumber: '03',
    name: 'ريان ابراهيم',
    initials: 'ر ا',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'ملك',
    isHighlightedSecret: true,
    avatarUrl: '/assets/aistudio/IMG-20261201-WA0009_5__edit_21419115858234_286b61a7.jpg',
    accentColor: '#F59E0B',
  },
  {
    id: 'khaled',
    rollNumber: '04',
    name: 'خالد',
    initials: 'خ',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'رجل شريف لم يثبت شيء',
    isHighlightedSecret: false,
    avatarUrl: '/assets/aistudio/IMG-20261021-WA0006_edit_22826792637020_b2275267.jpg',
    accentColor: '#84CC16',
  },
  {
    id: 'abdelrahman-samir',
    rollNumber: '05',
    name: 'عبدالرحمن سمير',
    initials: 'ع س',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'فرح',
    isHighlightedSecret: true,
    avatarUrl: '/assets/aistudio/received_1179448164964480_7cb657ad.jpeg',
    accentColor: '#3B82F6',
  },
  {
    id: 'hamza-ahmed',
    rollNumber: '06',
    name: 'حمزه احمد',
    initials: 'ح ا',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'رجل شريف لم يثبت شيء',
    isHighlightedSecret: false,
    accentColor: '#14B8A6',
  },
  {
    id: 'ayman',
    rollNumber: '07',
    name: 'ايمن',
    initials: 'ا',
    grade: 'الصف الثاني الإعدادي',
    secretText: 'رجل شريف لم يثبت شيء',
    isHighlightedSecret: false,
    avatarUrl: '/assets/aistudio/IMG-20261201-WA0009_3__edit_21376720560959_a5da69c6.jpg',
    accentColor: '#A855F7',
  },
];
