export type Tutor = {
  id: string;
  name: string;
  first: string;
  initials: string;
  degree: string;
  college?: string;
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
  url: 'https://adya.education',
  tagline: 'We assure your education',
  slogan: 'Learn. Grow. Excel.',
  description:
    'Classes 1st to 12th, all subjects including Computer Science and Coding. Adya Classes teaches at home in Sindri and nearby Dhanbad, and live online. Free demo class, teacher replacement and regular progress reports for parents.',
  phone: '+91 70619 67694',
  phone2: '+91 90311 39027',
  whatsapp: '917061967694',
  email: 'adyaclasses12@gmail.com',
  instagram: 'adya.classes',
  instagramUrl: 'https://instagram.com/adya.classes',
  office: 'Sindri, Dhanbad, Jharkhand',
  hours: 'Mon to Sat, 8am to 8pm IST',
  cities: ['Sindri', 'Dhanbad', 'Jharia', 'Bokaro'],
};

export const nav = [
  { label: 'Find a Teacher', href: '/#doubt' },
  { label: 'Our Teachers', href: '/#tutors' },
  { label: 'Student Stories', href: '/#stories' },
  { label: 'For Parents', href: '/#parents' },
];

export const classOptions = ['Class 1 to 5', 'Class 6 to 8', 'Class 9 to 10', 'Class 11 to 12'];
export const boardOptions = ['CBSE', 'ICSE / ISC', 'JAC Board'];
export const subjectOptions = [
  'Mathematics',
  'Science',
  'English',
  'Social Science',
  'Hindi',
  'Computer Science',
  'Coding',
];
export const timingOptions = ['Morning', 'Afternoon', 'Evening'];

export const tutors: Tutor[] = [
  {
    id: 'subhojeet-mandal',
    name: 'Subhojeet Mandal',
    first: 'Subhojeet',
    initials: 'SM',
    degree: 'B.Tech CSE',
    subjects: ['Computer Science', 'Coding'],
    boards: ['CBSE', 'ICSE', 'JAC'],
    classes: 'Class 6 to 12, Coding & AI foundations',
    experience: '4 years',
    city: 'Sindri',
    areas: 'Sindri and Dhanbad',
    quote:
      'Computer Science teacher, programming specialist and AI engineering mentor. I teach students to build, debug and think in logic.',
  },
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
    city: 'Dhanbad',
    areas: 'Bank More and Hirapur',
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
    city: 'Sindri',
    areas: 'Sindri and Jharia',
    quote: 'Organic chemistry becomes your highest scoring section once you see the patterns.',
  },
  {
    id: 'dilip-mandal',
    name: 'Dilip Mandal',
    first: 'Dilip',
    initials: 'DM',
    degree: 'M.A. English, B.Ed',
    college: 'Vinoba Bhave University',
    subjects: ['English'],
    boards: ['CBSE', 'ICSE', 'JAC'],
    classes: 'Class 6 to 12',
    experience: '25+ years',
    city: 'Dhanbad',
    areas: 'Dhanbad and Jharia',
    quote:
      'English subject expert with 25+ years of teaching experience. I teach students to read closely, think clearly and write answers that score.',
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
    areas: 'Dhanbad and Jharia',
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
    degree: 'M.A. History, B.Ed',
    college: 'Vinoba Bhave University',
    subjects: ['Social Science'],
    boards: ['CBSE', 'ICSE', 'JAC'],
    classes: 'Class 6 to 10',
    experience: '6 years',
    city: 'Sindri',
    areas: 'Sindri and Dhanbad',
    quote:
      'History, civics and geography become easy once you learn to connect events, maps and real life.',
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
    city: 'Dhanbad',
    areas: 'Dhanbad and Bokaro',
    quote: 'Diagrams, NCERT line by line clarity, and a rapid fire revision every week.',
  },
];

export const tutorCities = ['All', 'Sindri', 'Dhanbad', 'Bokaro'];
export const tutorSubjects = [
  'All',
  'Maths',
  'Physics',
  'Chemistry',
  'Biology',
  'Commerce',
  'English',
  'Computer Science',
  'Coding',
];

export const stories: Story[] = [
  {
    id: 'aarav',
    kind: 'student',
    name: 'Aarav Raj',
    meta: 'Class 12 CBSE, Sindri',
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
    metric: '2 hours saved daily',
    quote:
      'A verified female teacher at home changed our mornings. My daughter saves two hours of auto rickshaw travel to coaching and starts her homework before dinner.',
    tone: 'sand',
  },
  {
    id: 'ishita',
    kind: 'student',
    name: 'Ishita Sen',
    meta: 'Class 10 ICSE, Dhanbad',
    metric: 'Maths 61% to 88%',
    quote:
      'My school teacher rushed through trigonometry. Rohan sir spent three days on my doubts until it clicked. He never once looked at the clock.',
    tone: 'white',
  },
  {
    id: 'pranav',
    kind: 'student',
    name: 'Pranav Tiwari',
    meta: 'Class 11 Commerce, Bokaro',
    metric: 'Accounts 72% to 94%',
    quote:
      'Accounts was the subject I dreaded. Priya ma\u2019am started with one balance sheet a day, and now it is the paper I finish first.',
    tone: 'forest',
  },
  {
    id: 'rajeshwar',
    kind: 'parent',
    name: 'Mr. Rajeshwar Prasad',
    meta: 'Father of a Class 8 student, Dhanbad',
    metric: 'Report every Sunday',
    quote:
      'Every Sunday I get a message saying which chapters were covered and where my son is still weak. The teacher arrives at 6pm, and he arrives at 6pm.',
    tone: 'white',
  },
];

export const parentPoints = [
  {
    n: '01',
    title: 'Quality teaching',
    items: [
      {
        title: 'Experienced, qualified teachers',
        body: 'Subject interviews, a teaching demo and a background conversation before a teacher is assigned to your child.',
      },
      {
        title: 'Teacher replacement',
        body: 'If the teaching style is not working, tell us. We arrange a replacement teacher without restarting the process or charging for the change.',
      },
    ],
  },
  {
    n: '02',
    title: 'Personalised learning',
    items: [
      {
        title: 'Personalised learning plan',
        body: 'The first demo tells us where the child actually is. Lessons, practice and revision are planned around that gap, not around a fixed syllabus calendar.',
      },
      {
        title: 'Focused concepts, not rote learning',
        body: 'We teach the reasoning behind the answer, so the same idea still works when the question is phrased differently in the exam.',
      },
    ],
  },
  {
    n: '03',
    title: 'Parent involvement',
    items: [
      {
        title: 'Regular progress tracking',
        body: 'Short tests, chapter checkpoints and a weekly note on what improved and what still needs work, shared with the parent.',
      },
      {
        title: 'Parent support & communication',
        body: 'You are not guessing from a report card. Attendance, homework and concerns are a WhatsApp message away.',
      },
    ],
  },
];

export const steps = [
  {
    n: '01',
    title: 'Tell us the doubt.',
    text: 'The class, the subject, the locality. One short message, no card details and no account.',
  },
  {
    n: '02',
    title: 'Meet the match.',
    text: 'A qualified teacher takes a full demo class, at home or online. Watch how they explain before you pay anything.',
  },
  {
    n: '03',
    title: 'Keep the hour.',
    text: 'If it clicks, the monthly plan is agreed in writing. If it does not, we replace the teacher or you owe nothing.',
  },
];

export const faqs = [
  {
    q: 'Which classes and subjects do you teach?',
    a: 'Classes 1st to 12th, all subjects. The core subjects are Mathematics, Science, English, Social Science and Hindi, along with Computer Science and Coding, for CBSE, ICSE and JAC students. Need a specific chapter or language paper? Ask on WhatsApp.',
  },
  {
    q: 'Why to choose Adya Classes?',
    a: 'Because the teacher is matched to your child, not to a batch. You get a free demo before paying, home or live online classes, a personalised learning plan, regular progress reports, teacher replacement if the fit is not right, and expert teachers for every subject — including Computer Science, Coding and AI foundations.',
  },
  {
    q: 'Is the demo class really free?',
    a: 'Yes. One full class, at home or online, with no registration fee and no card details. Free demo classes are available for all classes. You pay only if you decide to continue.',
  },
  {
    q: 'Do you teach at home or online?',
    a: 'Both. Home tuition is available in Sindri and nearby Dhanbad, including Jharia and Bokaro. Live online classes are available anywhere, with the same teacher and the same progress reports.',
  },
  {
    q: 'How does teacher replacement work?',
    a: 'If the teaching style is not suiting your child, send one WhatsApp message. We arrange a replacement teacher and a fresh demo. You do not pay for the changeover or lose the progress notes.',
  },
  {
    q: 'How are monthly fees decided and paid?',
    a: 'Fees depend on the class, subject and number of weekly classes. You get the exact monthly amount in writing before the demo. Pay by UPI or bank transfer at the end of each month.',
  },
  {
    q: 'Can we request a female teacher?',
    a: 'Yes. Mention it in the form and we will only propose female teachers for that slot.',
  },
];

