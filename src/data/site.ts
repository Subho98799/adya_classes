export type Tutor = {
  id: string;
  name: string;
  first: string;
  initials: string;
  degree: string;
  college: string;
  subjects: string[];
  boards: string[];
  classes: string;
  experience: string;
  city: string;
  areas: string;
  quote: string;
};

export type Story = {
  id: string;
  kind: 'student' | 'parent';
  name: string;
  meta: string;
  quote: string;
  metric?: string;
  featured?: boolean;
  tone: 'white' | 'sand' | 'forest' | 'ink';
};

export const site = {
  name: 'Adya Classes',
  url: 'https://adyaclasses.in',
  description:
    'Verified 1-on-1 home tutors across Jharkhand for CBSE, ICSE and JAC students. Free first demo, Aadhaar-verified mentors, fees agreed in writing.',
  phone: '+91 90000 00000',
  whatsapp: '919000000000',
  email: 'hello@adyaclasses.in',
  hours: 'Mon to Sat, 8am to 8pm IST',
  cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar', 'Dumka', 'Giridih'],
};

export const nav = [
  { label: 'Find a Mentor', href: '/#doubt' },
  { label: 'Our Tutors', href: '/#tutors' },
  { label: 'Student Stories', href: '/#stories' },
  { label: 'For Parents', href: '/#parents' },
];

export const classOptions = ['Class 6 to 8', 'Class 9 to 10', 'Class 11 to 12', 'JEE / NEET Foundation'];
export const boardOptions = ['CBSE', 'ICSE / ISC', 'JAC Board'];
export const subjectOptions = [
  'Maths',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Accounts / Commerce',
  'Computer / Coding',
];
export const timingOptions = ['Morning', 'Afternoon', 'Evening'];

export const tutors: Tutor[] = [
  {
    id: 'rohan-verma',
    name: 'Rohan Verma',
    first: 'Rohan',
    initials: 'RV',
    degree: 'B.Tech',
    college: 'NIT Jamshedpur',
    subjects: ['Physics', 'Maths'],
    boards: ['CBSE', 'ICSE'],
    classes: 'Class 9 to 12, JEE Foundation',
    experience: '5 years',
    city: 'Jamshedpur',
    areas: 'Bistupur and Sakchi',
    quote: 'I break derivations down to everyday logic. Zero rote memorisation.',
  },
  {
    id: 'ananya-sinha',
    name: 'Ananya Sinha',
    first: 'Ananya',
    initials: 'AS',
    degree: 'M.Sc. Chemistry',
    college: 'Ranchi University',
    subjects: ['Chemistry'],
    boards: ['CBSE', 'JAC'],
    classes: 'Class 8 to 12, NEET',
    experience: '6 years',
    city: 'Ranchi',
    areas: 'Lalpur and Morabadi',
    quote: 'Organic chemistry becomes your highest scoring section once you see the patterns.',
  },
  {
    id: 'vikash-kumar-mahto',
    name: 'Vikash Kumar Mahto',
    first: 'Vikash',
    initials: 'VM',
    degree: 'M.A. English, B.Ed',
    college: 'Ranchi University',
    subjects: ['English'],
    boards: ['CBSE', 'ICSE', 'JAC'],
    classes: 'Class 6 to 10',
    experience: '7 years',
    city: 'Dhanbad',
    areas: 'Bank More and Hirapur',
    quote: 'Focused on the answer writing structure that board examiners actually reward.',
  },
  {
    id: 'priya-chatterjee',
    name: 'Priya Chatterjee',
    first: 'Priya',
    initials: 'PC',
    degree: 'M.Com, CA Inter',
    college: 'St. Xavier\u2019s College, Kolkata',
    subjects: ['Commerce'],
    boards: ['CBSE', 'ISC'],
    classes: 'Class 11 and 12',
    experience: '4 years',
    city: 'Bokaro',
    areas: 'Sector 4 and Chas',
    quote: 'Balance sheets stop being scary after our first two sessions.',
  },
  {
    id: 'saurabh-jha',
    name: 'Saurabh Jha',
    first: 'Saurabh',
    initials: 'SJ',
    degree: 'B.Tech, Computer Science',
    college: 'BIT Mesra',
    subjects: ['Maths'],
    boards: ['CBSE', 'ICSE'],
    classes: 'Class 8 to 12, coding',
    experience: '4 years',
    city: 'Ranchi',
    areas: 'Kanke Road and Harmu',
    quote: 'Visual problem solving for Maths, hands on logic for coding.',
  },
  {
    id: 'neha-kumari',
    name: 'Neha Kumari',
    first: 'Neha',
    initials: 'NK',
    degree: 'M.Sc. Biotechnology',
    college: 'Sido Kanhu Murmu University',
    subjects: ['Biology'],
    boards: ['CBSE', 'JAC'],
    classes: 'Class 7 to 12, NEET Foundation',
    experience: '5 years',
    city: 'Dumka',
    areas: 'Dumka and Deoghar',
    quote: 'Diagrams, NCERT line by line clarity, and a rapid fire revision every week.',
  },
];

export const tutorCities = ['All', 'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Dumka'];
export const tutorSubjects = ['All', 'Maths', 'Physics', 'Chemistry', 'Biology', 'Commerce', 'English'];

export const stories: Story[] = [
  {
    id: 'aarav',
    kind: 'student',
    name: 'Aarav Raj',
    meta: 'Class 12 CBSE, DPS Ranchi',
    metric: 'Physics 54% to 91%',
    quote:
      'I stopped nodding along in class. Ananya ma\u2019am made me redo electrostatics from the basics, and not once did she make me feel stupid for asking what a field actually is.',
    featured: true,
    tone: 'white',
  },
  {
    id: 'sunita',
    kind: 'parent',
    name: 'Mrs. Sunita Devi',
    meta: 'Mother of a Class 10 JAC student, Dhanbad',
    quote:
      'A verified female tutor at home changed our mornings. My daughter saves two hours of auto rickshaw travel to coaching and starts her homework before dinner.',
    tone: 'sand',
  },
  {
    id: 'ishita',
    kind: 'student',
    name: 'Ishita Sen',
    meta: 'Class 10 ICSE, Carmel School Jamshedpur',
    quote:
      'My school teacher rushed through trigonometry. Rohan sir spent three days on my doubts until it clicked. He never once looked at the clock.',
    tone: 'white',
  },
  {
    id: 'pranav',
    kind: 'student',
    name: 'Pranav Tiwari',
    meta: 'Class 11 Commerce, Bokaro',
    quote:
      'Accounts was the subject I dreaded. Priya ma\u2019am started with one balance sheet a day, and now it is the paper I finish first.',
    tone: 'forest',
  },
  {
    id: 'rajeshwar',
    kind: 'parent',
    name: 'Mr. Rajeshwar Prasad',
    meta: 'Father of a Class 8 student, Dumka',
    quote:
      'Every Sunday I get a message saying which chapters were covered and where my son is still weak. The tutor arrives at 6pm, and he arrives at 6pm.',
    tone: 'white',
  },
];

export const proofStats = [
  { value: '420+', label: 'families taught' },
  { value: '4.9', label: 'average rating' },
  { value: '7', label: 'cities covered' },
];

export const parentPoints = [
  {
    n: '01',
    title: 'Five step vetting',
    body: 'Every tutor clears Aadhaar and address verification, a degree audit and a live teaching demo before stepping into your home.',
  },
  {
    n: '02',
    title: 'Zero drama replacement',
    body: 'If the learning is not clicking after a few weeks, send one WhatsApp message. A new tutor is in front of you within 48 hours, at no extra cost.',
  },
  {
    n: '03',
    title: 'Weekly WhatsApp report',
    body: 'Every Sunday you get the chapters covered, test scores and weak areas. No surprises two weeks before the board exam.',
  },
  {
    n: '04',
    title: 'Fees written down',
    body: 'One monthly quote, agreed in writing before the first paid class. No agency cut, no negotiation at your door.',
  },
];

export const steps = [
  {
    n: '01',
    title: 'Tell us the doubt.',
    text: 'The chapter, the board, the locality. Thirty seconds, no card details, no account.',
  },
  {
    n: '02',
    title: 'Meet the match.',
    text: 'A verified mentor comes home for a full class. You watch how they explain before you pay anything.',
  },
  {
    n: '03',
    title: 'Keep the hour.',
    text: 'If it clicks, the monthly fee is agreed in writing. If it does not, you walk away owing nothing.',
  },
];

export const faqs = [
  {
    q: 'Is the first demo class genuinely free?',
    a: 'Yes. One full class at home, no registration fee, no card details. You pay only if you decide to continue with the same tutor.',
  },
  {
    q: 'Can we request a female home tutor?',
    a: 'Yes, and it is the most common request we get. Mention it in the form and we will only send verified female mentors for that slot.',
  },
  {
    q: 'Which boards and classes do you cover across Jharkhand?',
    a: 'CBSE, ICSE and JAC from Class 6 to 12, plus JEE and NEET foundation. Home tuition is available in Ranchi, Jamshedpur, Dhanbad, Bokaro, Hazaribagh, Deoghar, Dumka and Giridih.',
  },
  {
    q: 'How are monthly fees decided and paid?',
    a: 'Fees depend on the class, subject and number of weekly classes. You get the exact monthly amount in writing before the demo. Pay by UPI or bank transfer directly to the tutor, at the end of each month.',
  },
  {
    q: 'What if we want to change the tutor mid session?',
    a: 'One WhatsApp message is enough. We arrange a replacement demo within 48 hours and do not charge for the changeover.',
  },
];

export const heroTutor = {
  name: 'Ananya Sinha',
  initials: 'AS',
  degree: 'M.Sc. Chemistry, Ranchi University',
  city: 'Ranchi',
  areas: 'Lalpur and Morabadi',
  chip: 'ID and degree verified',
  chapter: 'Ch. 4 Chemical bonding',
  status: 'Doubt cleared',
  note: 'First time Chemistry actually made sense before pre boards.',
  rating: '4.9/5 from 420+ Jharkhand students',
  thisWeek: '4 classes done',
};
