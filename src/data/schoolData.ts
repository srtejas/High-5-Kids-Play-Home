export interface CampusPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export interface ProgramItem {
  id: string;
  index: string;
  name: string;
  shortNote: string;
  description: string;
  highlights: string[];
  accentHex: string;
  span?: 'wide' | 'normal';
}

export type NoticeCategory = 'Admissions' | 'Events' | 'Parent Notices';

export interface AnnouncementItem {
  id: string;
  title: string;
  category: NoticeCategory;
  dateLabel: string;
  summary: string;
  details: string[];
  actionLabel: string;
  actionTarget: string;
}

export type AcademicTerm = 'Term 1' | 'Term 2' | 'Term 3';

export interface CalendarEvent {
  id: string;
  term: AcademicTerm;
  monthLabel: string;
  dateRange: string;
  title: string;
  category: 'Academic' | 'Celebration' | 'Holiday' | 'Parent Meet';
  note: string;
  icsDateStart: string;
  icsDateEnd: string;
}

/**
 * Facts verified from public Google / Justdial / Skoodos / LocalSaathi listings
 * for High 5 Kids Play Home. Unknown details (phone, email, exact daily timings,
 * fees, staff names) are intentionally omitted rather than fabricated.
 */
export const SCHOOL_INFO = {
  shortName: 'High 5 Kids',
  fullName: 'High 5 Kids Play Home',
  neighborhood: 'RHCS Layout, Annapoorneshwari Nagar',
  localityLine: 'Nagarbhavi 2nd Stage, Bengaluru',
  addressLine1: '190, 6th Cross Road, Nagarbhavi 2nd Stage',
  addressLine2: 'RHCS Layout, Annapoorneshwari Nagar, Bengaluru, Karnataka – 560091',
  fullAddress:
    '190, 6th Cross Road, Nagarbhavi 2nd Stage, RHCS Layout, Annapoorneshwari Nagar, Bengaluru, Karnataka 560091',
  googleMapsUrl: 'https://share.google/YvE2PKeWVgQIxS8xq',
  ratingValue: '4.9 / 5',
  ratingCaption: 'Justdial rating (40+ parent reviews)',
  phoneDisplay: 'To be added by school office',
  emailDisplay: 'To be added by school office',
  hoursDisplay: 'Weekday mornings & daycare (confirm exact hours on visit)',
  brandColors: {
    blue: '#0284C7',
    green: '#65A30D',
    yellow: '#EAB308',
    orange: '#EA580C',
    berry: '#DB2777',
  },
} as const;

export const CAMPUS_PHOTOS: CampusPhoto[] = [
  {
    id: 'festive-gathering',
    src: '/assets/aistudio/image_57b5a5ff.png',
    title: 'Festive Gate Gathering',
    caption:
      'Teachers and young learners gathered outside the decorated entrance of High 5 Kids Play Home during a festive celebration.',
    alt: 'Teachers and children standing together outside the decorated colorful gate of High 5 Kids Play Home in Bengaluru',
    objectPosition: '50% 30%',
  },
  {
    id: 'classroom-circle',
    src: '/assets/aistudio/image_0f7b1840.png',
    title: 'Classroom Circle & Mindfulness',
    caption:
      'Children seated on cushioned colorful floor mats in the bright orange-and-green classroom during a guided calm-breathing session.',
    alt: 'Teacher guiding young children sitting cross-legged on colorful foam mats inside the bright classroom',
    objectPosition: '50% 45%',
  },
  {
    id: 'vegetable-day',
    src: '/assets/aistudio/image_91b8c7a7.png',
    title: 'Vegetable Day Celebration',
    caption:
      'Students standing together in front of handmade paper vegetable cutouts and balloons for a themed healthy-eating activity day.',
    alt: 'Children standing in front of a white school gate decorated with colorful balloons and handmade paper vegetable cutouts',
    objectPosition: '50% 30%',
  },
];

export const KEY_FACTS = [
  {
    value: 'RHCS Layout',
    label: 'Annapoorneshwari Nagar, Bengaluru',
  },
  {
    value: '4.9 / 5',
    label: 'Parent rating on Justdial (40+ reviews)',
  },
  {
    value: 'Playgroup – UKG',
    label: 'Play Home, Nursery, LKG & UKG',
  },
  {
    value: 'Daycare',
    label: 'Plus dance & music activity classes',
  },
] as const;

export const ABOUT_PILLARS = [
  {
    index: '01.',
    title: 'Warm, Safe Neighbourhood Setting',
    description:
      'Located on a quiet residential cross road in RHCS Layout, Nagarbhavi 2nd Stage, with supportive staff and a welcoming home-like scale.',
    accentHex: '#0284C7',
  },
  {
    index: '02.',
    title: 'Hands-On Classroom Learning',
    description:
      'Bright, padded indoor play and learning spaces encourage calm circle time, early numeracy, sensory toys, and comfortable group routines.',
    accentHex: '#EA580C',
  },
  {
    index: '03.',
    title: 'Themed Days & Creative Expression',
    description:
      'Children participate in cultural festivals, theme days like Vegetable Day, and extracurricular dance and music activities alongside core learning.',
    accentHex: '#65A30D',
  },
] as const;

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'playgroup',
    index: '01.',
    name: 'Playgroup / Play Home',
    shortNote: 'Early socialization & play',
    description:
      'A gentle first step away from home focused on comfort, social interaction, rhymes, sensory play, and simple daily routines.',
    highlights: [
      'Settling-in support with attentive teachers',
      'Circle time, rhymes, and calm breathing habits',
      'Padded floor play and age-appropriate toys',
    ],
    accentHex: '#0284C7',
    span: 'normal',
  },
  {
    id: 'nursery',
    index: '02.',
    name: 'Nursery',
    shortNote: 'Language & curiosity',
    description:
      'Builds listening skills, early vocabulary, color and shape recognition, fine motor control, and confident participation in group activities.',
    highlights: [
      'Storytelling, picture talk, and spoken expression',
      'Hands-on craft, sorting, and pre-writing play',
      'Guided group games that build sharing habits',
    ],
    accentHex: '#EA580C',
    span: 'normal',
  },
  {
    id: 'lkg-ukg',
    index: '03.',
    name: 'LKG & UKG',
    shortNote: 'Kindergarten readiness',
    description:
      'Structured foundational learning covering early literacy, numeracy, handwriting readiness, environmental awareness, and confidence for primary school.',
    highlights: [
      'Foundational phonics, reading, and number concepts',
      'Theme-based learning on nature, health, and community',
      'Regular classroom readiness and revision activities',
    ],
    accentHex: '#65A30D',
    span: 'normal',
  },
  {
    id: 'daycare',
    index: '04.',
    name: 'Daycare / Day Boarding',
    shortNote: 'Support for working parents',
    description:
      'A supervised, caring environment beyond morning class hours for families seeking dependable neighbourhood childcare. Confirm available slots and timings directly with the school office.',
    highlights: [
      'Structured post-class rest, snack, and play routines',
      'Safe indoor supervision in a familiar campus',
      'Flexible coordination for working families in Nagarbhavi',
    ],
    accentHex: '#DB2777',
    span: 'wide',
  },
  {
    id: 'activities',
    index: '05.',
    name: 'Dance, Music & Theme Days',
    shortNote: 'Extracurricular engagement',
    description:
      'Creative movement, music classes, festive gatherings, and hands-on theme celebrations such as Vegetable Day that keep young learners joyful and expressive.',
    highlights: [
      'Dance and music activity sessions',
      'Festival and traditional dress celebrations',
      'Parent-visible theme days throughout the year',
    ],
    accentHex: '#EAB308',
    span: 'normal',
  },
];

export const SAMPLE_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'sample-admissions',
    title: 'Admissions Enquiry Open for Playgroup, Nursery, LKG, UKG & Daycare',
    category: 'Admissions',
    dateLabel: 'Sample notice · Update date',
    summary:
      'Families in RHCS Layout and Nagarbhavi can request a campus walkthrough to discuss seat availability, program fit, and daily timings.',
    details: [
      'Parents interested in Playgroup, Nursery, LKG, UKG, or Daycare can use the inquiry form below or visit the campus at 190, 6th Cross Road, RHCS Layout.',
      'Please confirm current seat availability, age-group eligibility, fee structure, and required documents directly with the school office.',
    ],
    actionLabel: 'Request a Campus Visit',
    actionTarget: '#contact',
  },
  {
    id: 'sample-vegetable-day',
    title: 'Healthy Habits & Vegetable Day Activity Celebration',
    category: 'Events',
    dateLabel: 'Sample notice · Update date',
    summary:
      'A colourful theme morning introducing young learners to everyday vegetables, healthy eating, and interactive classroom display activities.',
    details: [
      'Children learn to identify common vegetables by name, colour, and shape through songs, paper crafts, and classroom games.',
      'Final dress code and timing instructions can be posted here by teachers ahead of each theme day.',
    ],
    actionLabel: 'View Academic Calendar',
    actionTarget: '#calendar',
  },
  {
    id: 'sample-ptm',
    title: 'Parent-Teacher Interaction & Term Progress Update',
    category: 'Parent Notices',
    dateLabel: 'Sample notice · Update date',
    summary:
      'Dedicated slot for parents and educators to review classroom comfort, early milestones, and upcoming term activities.',
    details: [
      'Exact Saturday slots and classroom timings will be announced by the school office before each term review.',
      'Parents can share any routine, dietary, or learning observations directly during the meeting.',
    ],
    actionLabel: 'Go to Contact Details',
    actionTarget: '#contact',
  },
  {
    id: 'sample-activities',
    title: 'Dance & Music Activity Schedule Reminder',
    category: 'Events',
    dateLabel: 'Sample notice · Update date',
    summary:
      'Reminder slot for weekly extracurricular dance and music sessions, seasonal celebrations, and comfortable clothing guidelines.',
    details: [
      'This notice card demonstrates how weekly reminders for activities, uniform days, or transport updates appear cleanly on mobile phones.',
      'Replace this preview text with official circulars from High 5 Kids Play Home before publishing.',
    ],
    actionLabel: 'Explore Programs',
    actionTarget: '#programs',
  },
];

export const SAMPLE_CALENDAR: CalendarEvent[] = [
  {
    id: 'cal-reopening',
    term: 'Term 1',
    monthLabel: 'Jun',
    dateRange: 'First week of June (tentative)',
    title: 'Academic Year Reopening & Welcome Week',
    category: 'Academic',
    note: 'Gentle settling-in activities for Playgroup, Nursery, LKG & UKG.',
    icsDateStart: '20260601',
    icsDateEnd: '20260602',
  },
  {
    id: 'cal-veg-day',
    term: 'Term 1',
    monthLabel: 'Jul',
    dateRange: 'Mid-July (tentative)',
    title: 'Vegetable Day & Healthy Habits Theme',
    category: 'Celebration',
    note: 'Interactive colour, craft, and nutrition awareness celebration.',
    icsDateStart: '20260715',
    icsDateEnd: '20260716',
  },
  {
    id: 'cal-independence',
    term: 'Term 1',
    monthLabel: 'Aug',
    dateRange: '15 Aug',
    title: 'Independence Day',
    category: 'Holiday',
    note: 'National holiday; school celebration schedule announced prior.',
    icsDateStart: '20260815',
    icsDateEnd: '20260816',
  },
  {
    id: 'cal-ptm-1',
    term: 'Term 1',
    monthLabel: 'Sep',
    dateRange: 'Late September (tentative)',
    title: 'Term 1 Parent-Teacher Meeting',
    category: 'Parent Meet',
    note: 'Update on settling-in, classroom routines, and early progress.',
    icsDateStart: '20260926',
    icsDateEnd: '20260927',
  },
  {
    id: 'cal-rajyotsava',
    term: 'Term 2',
    monthLabel: 'Nov',
    dateRange: '01 Nov',
    title: 'Kannada Rajyotsava',
    category: 'Holiday',
    note: 'State holiday; cultural activity day dates confirmed by school.',
    icsDateStart: '20261101',
    icsDateEnd: '20261102',
  },
  {
    id: 'cal-children-day',
    term: 'Term 2',
    monthLabel: 'Nov',
    dateRange: '14 Nov',
    title: 'Children’s Day Celebration',
    category: 'Celebration',
    note: 'Fun games, dance, music, and festive classroom morning.',
    icsDateStart: '20261114',
    icsDateEnd: '20261115',
  },
  {
    id: 'cal-republic',
    term: 'Term 3',
    monthLabel: 'Jan',
    dateRange: '26 Jan',
    title: 'Republic Day',
    category: 'Holiday',
    note: 'National holiday across Bengaluru schools.',
    icsDateStart: '20270126',
    icsDateEnd: '20270127',
  },
  {
    id: 'cal-annual-day',
    term: 'Term 3',
    monthLabel: 'Mar',
    dateRange: 'Mid-March (tentative)',
    title: 'Annual Day & Term 3 Parent-Teacher Meet',
    category: 'Parent Meet',
    note: 'Student showcase, dance & music performances, and year-end wrap-up.',
    icsDateStart: '20270314',
    icsDateEnd: '20270315',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Calendar', href: '#calendar' },
  { label: 'Contact', href: '#contact' },
] as const;

export function buildIcsContent(event: CalendarEvent): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//High 5 Kids Play Home//Academic Calendar Preview//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@high5kids.preview`,
    `DTSTART;VALUE=DATE:${event.icsDateStart}`,
    `DTEND;VALUE=DATE:${event.icsDateEnd}`,
    `SUMMARY:${event.title} — ${SCHOOL_INFO.fullName}`,
    `DESCRIPTION:${event.note} (Sample preview entry — confirm exact date with school office.)`,
    `LOCATION:${SCHOOL_INFO.fullAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
