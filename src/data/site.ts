/**
 * Single source of truth for contact details, navigation and verified facts.
 * Facts here come from the academy's own website content — keep marketing
 * claims out of this file unless the academy has confirmed them.
 */

export const SITE = {
  name: 'Cambridge Academy of English',
  tagline: 'Bringing Language to Life',
  /** The academy's own headline claim. */
  years: 21,
  iso: 'An ISO 9001 certified institute',
  address: {
    line1: 'No 87, 2nd Floor, Nehru Road',
    line2: 'Kammanahalli, Bangalore 560084',
    region: 'Karnataka, India',
    mapsUrl: 'https://maps.google.com/?q=Cambridge+Academy+of+English+Kammanahalli+Bangalore',
  },
  phones: [
    { label: '080-4094 3580', href: 'tel:+918040943580', raw: '08040943580' },
    { label: '+91 89705 06004', href: 'tel:+918970506004', raw: '8970506004' },
    { label: '+91 96208 06004', href: 'tel:+919620806004', raw: '9620806004' },
  ],
  email: 'info@cambridgeacademyofenglish.com',
  whatsapp: '918970506004',
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 9:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const whatsappLink = (text = 'Hello Cambridge Academy of English, I would like to know about your courses and batch timings.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { title: string; href: string; links: NavLink[] };

export const COURSE_NAV: NavGroup[] = [
  {
    title: 'Spoken English',
    href: '/courses/spoken-english-offline',
    links: [
      { label: 'Spoken English — Classroom', href: '/courses/spoken-english-offline' },
      { label: 'Spoken English — Online', href: '/courses/spoken-english-online' },
      { label: 'Advanced Spoken English', href: '/courses/advanced-spoken-english' },
    ],
  },
  {
    title: 'Exam Preparation',
    href: '/courses/ielts-preparation',
    links: [
      { label: 'IELTS', href: '/courses/ielts-preparation' },
      { label: 'PTE Academic', href: '/courses/pte-preparation' },
      { label: 'OET', href: '/courses/oet-preparation' },
      { label: 'TOEFL iBT', href: '/courses/toefl-preparation' },
      { label: 'CELPIP', href: '/courses/celpip-preparation' },
      { label: 'LanguageCert', href: '/courses/languagecert-preparation' },
      { label: 'C1 Advanced (CAE)', href: '/courses/cae-preparation' },
      { label: 'C2 Proficiency (CPE)', href: '/courses/cpe-preparation' },
    ],
  },
  {
    title: 'English for Adults',
    href: '/courses/general-english',
    links: [
      { label: 'General English', href: '/courses/general-english' },
      { label: 'Professional English', href: '/courses/professional-english' },
      { label: 'Business Communication', href: '/courses/business-communication' },
    ],
  },
  {
    title: 'Foreign Nationals',
    href: '/courses/diploma-in-english-language',
    links: [
      { label: 'Diploma in English Language', href: '/courses/diploma-in-english-language' },
      { label: 'Advanced Diploma', href: '/courses/advanced-diploma-in-english-language' },
      { label: 'Master Diploma', href: '/courses/master-diploma-in-english-language' },
    ],
  },
  {
    title: 'Teacher Training',
    href: '/courses/teacher-training',
    links: [
      { label: 'TEFL / TESOL', href: '/courses/teacher-training' },
      { label: 'Cambridge TKT', href: '/courses/tkt-preparation' },
      { label: 'Train the Trainer', href: '/courses/corporate-trainer-certification' },
    ],
  },
  {
    title: 'Foreign Languages',
    href: '/courses/german-language',
    links: [
      { label: 'German', href: '/courses/german-language' },
      { label: 'French', href: '/courses/french-language' },
      { label: 'Spanish', href: '/courses/spanish-language' },
      { label: 'Chinese (Mandarin)', href: '/courses/chinese-mandarin-language' },
      { label: 'Japanese', href: '/courses/japanese-language' },
      { label: 'Arabic', href: '/courses/arabic-language' },
    ],
  },
  {
    title: 'English for Kids',
    href: '/courses/kids-academic-english',
    links: [
      { label: 'Academic English for Kids', href: '/courses/kids-academic-english' },
      { label: 'A2 Key for Schools', href: '/courses/a2-key-for-schools' },
      { label: 'B1 Preliminary for Schools', href: '/courses/b1-preliminary-for-schools' },
    ],
  },
];

export const ABOUT_NAV: NavLink[] = [
  { label: 'About the Academy', href: '/about', note: '21 years of language training' },
  { label: 'Vision & Mission', href: '/about/vision-mision', note: 'What drives our teaching' },
  { label: 'Values of Cambridge', href: '/about/values-of-cambridge', note: 'The principles we teach by' },
  { label: 'Our Trainers', href: '/our-trainers', note: 'TESOL / CELTA certified faculty' },
];

export const ADMISSION_NAV: NavLink[] = [
  { label: 'How to Apply', href: '/admission', note: 'Three simple steps' },
  { label: 'Indian Students', href: '/admission/indian-students', note: 'Online admission form' },
  { label: 'Foreign Students', href: '/admission/foreign-students', note: 'Visa & passport details' },
  { label: 'Terms & Process', href: '/admission/terms-process', note: 'Fees, visa, accommodation' },
  { label: 'Academic Extracts', href: '/admission/academic-extracts', note: 'CEFR curriculum & assessment' },
];

export const MAIN_NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', children: ABOUT_NAV },
  { label: 'Courses', href: '/courses', mega: true },
  { label: 'Admission', href: '/admission', children: ADMISSION_NAV },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Certificate', href: '/certificate' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Verified institutional facts (from the academy's own content). */
export const FACTS = [
  { value: '21', suffix: 'years', label: 'Of English language training in Bangalore' },
  { value: '18', suffix: '+', label: 'Countries our students have come from' },
  { value: '6', suffix: 'levels', label: 'CEFR-aligned, from A1 beginner to C2 mastery' },
  { value: '30', suffix: '+', label: 'Programmes across English, exams and languages' },
];

export const EXAMS = ['IELTS', 'PTE Academic', 'OET', 'TOEFL iBT', 'CELPIP', 'LanguageCert', 'Cambridge C1 Advanced', 'Cambridge C2 Proficiency', 'Cambridge TKT', 'A2 Key', 'B1 Preliminary'];

/**
 * Colour combinations per course family. Each pairs a brand colour with a
 * complementary hue so every category feels distinct but still on-brand.
 * Used for card accents, page heroes, badges and patterns.
 */
export type Theme = { from: string; to: string; soft: string; ink: string; label: string };
export const CATEGORY_THEME: Record<string, Theme> = {
  'spoken-english': { from: '#2b3990', to: '#4f6bed', soft: '#eef1fe', ink: '#1c2661', label: 'Spoken English' },
  'exam-preparation': { from: '#b51c22', to: '#f0623a', soft: '#fff1ec', ink: '#7a1216', label: 'Exam Preparation' },
  'english-adults': { from: '#141c49', to: '#c9a45c', soft: '#faf5ea', ink: '#141c49', label: 'English for Adults' },
  'foreign-nationals': { from: '#0e6e72', to: '#2b3990', soft: '#e9f6f5', ink: '#0b4b4e', label: 'Foreign Nationals' },
  'teacher-training': { from: '#5b3cc4', to: '#2b3990', soft: '#f1edfd', ink: '#3a2585', label: 'Teacher Training' },
  'foreign-languages': { from: '#c9761a', to: '#d2232a', soft: '#fdf3e7', ink: '#7c430a', label: 'Foreign Languages' },
  'kids-english': { from: '#0f9a6e', to: '#2b8fd6', soft: '#e8f8f2', ink: '#0b5e44', label: 'English for Kids' },
};
export const DEFAULT_THEME: Theme = CATEGORY_THEME['spoken-english'];
export const themeGradient = (t: Theme, angle = 135) => `linear-gradient(${angle}deg, ${t.from}, ${t.to})`;

const NAV_KEYS = ['spoken-english', 'exam-preparation', 'english-adults', 'foreign-nationals', 'teacher-training', 'foreign-languages', 'kids-english'];
const SLUG_THEME: Record<string, string> = {};
COURSE_NAV.forEach((g, i) => g.links.forEach((l) => (SLUG_THEME[l.href] = NAV_KEYS[i])));

const PATH_THEME: [RegExp, string][] = [
  [/^\/about\/values/, 'english-adults'],
  [/^\/about\/vision/, 'teacher-training'],
  [/^\/about/, 'spoken-english'],
  [/^\/our-trainers/, 'teacher-training'],
  [/^\/admission/, 'foreign-nationals'],
  [/^\/extra/, 'foreign-nationals'],
  [/^\/contact/, 'exam-preparation'],
  [/^\/book/, 'exam-preparation'],
  [/^\/success-stories/, 'exam-preparation'],
  [/^\/testimonials/, 'kids-english'],
  [/^\/test/, 'spoken-english'],
  [/^\/(certificate|verification)/, 'english-adults'],
  [/ielts|exam|oet|toefl|pte/i, 'exam-preparation'],
  [/foreign-language/i, 'foreign-languages'],
  [/tefl|tkt|teacher/i, 'teacher-training'],
  [/diploma/i, 'foreign-nationals'],
  [/spoken|speaking|english-course|class-room/i, 'spoken-english'],
];

/** Colour theme for any route — used for the page backdrop and accents. */
export function themeForPath(path: string): Theme {
  const p = path.replace(/\/$/, '') || '/';
  if (SLUG_THEME[p]) return CATEGORY_THEME[SLUG_THEME[p]];
  const hit = PATH_THEME.find(([re]) => re.test(p));
  return hit ? CATEGORY_THEME[hit[1]] : DEFAULT_THEME;
}
