export const school = {
  name: 'Harrison Christian Academy',
  tagline: 'Empowering young minds through faith and excellence',
  email: 'info@harrisonca.co.za',
  phone: '+27 (0)123 456 7890',
  website: 'harrisonca.co.za',
  address: 'Main Road, City, Province, South Africa',
  npoNumber: '123456789',
  registrationNumber: 'K123456',
  colors: 'Green and white',
};

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/events', label: 'Events' },
  { href: '/announcements', label: 'Announcements' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/fees', label: 'Fees' },
  { href: '/parent-portal', label: 'Parent Portal' },
  { href: '/student-portal', label: 'Student Portal' },
  { href: '/admin', label: 'Admin' },
  { href: '/contact', label: 'Contact' },
];

export const grades = ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'];

export const announcements = [
  {
    id: 1,
    title: '2026 Admissions Are Open',
    date: '2026-07-01',
    audience: 'Parents',
    summary: 'Families can submit learner applications online and upload supporting documents.',
    status: 'Published',
  },
  {
    id: 2,
    title: 'Winter Uniform Reminder',
    date: '2026-06-24',
    audience: 'All learners',
    summary: 'Please ensure learners wear the correct green jersey, school tie, and closed school shoes.',
    status: 'Published',
  },
  {
    id: 3,
    title: 'Term Fee Statements Available',
    date: '2026-06-18',
    audience: 'Parent portal',
    summary: 'Parents can view balances, download statements, and upload proof of payment.',
    status: 'Published',
  },
];

export const events = [
  {
    id: 1,
    title: 'Open Day',
    date: '2026-07-18',
    time: '09:00',
    location: 'School Hall',
    description: 'Meet teachers, tour classrooms, and learn about admissions for the next academic year.',
    category: 'Admissions',
    poster: 'Open day poster ready for upload',
  },
  {
    id: 2,
    title: 'Sports Day',
    date: '2026-08-08',
    time: '08:30',
    location: 'Sports Field',
    description: 'Inter-house athletics and family activities for all grades.',
    category: 'Sports',
    poster: 'Sports day poster ready for upload',
  },
  {
    id: 3,
    title: 'Parent-Teacher Meetings',
    date: '2026-08-20',
    time: '14:00',
    location: 'Classrooms',
    description: 'Scheduled meetings to discuss learner progress, reports, and support plans.',
    category: 'Parents',
    poster: 'Meeting notice ready for upload',
  },
];

export const fees = [
  { id: 1, item: 'Tuition Fee', amount: 'R 3,500', period: 'Monthly' },
  { id: 2, item: 'Registration Fee', amount: 'R 850', period: 'Once-off' },
  { id: 3, item: 'Activity Fee', amount: 'R 500', period: 'Annual' },
  { id: 4, item: 'Stationery & Books', amount: 'R 800', period: 'Annual' },
];

export const uniforms = [
  { id: 1, item: 'School Shirt', size: 'Various', price: 'R 300' },
  { id: 2, item: 'School Pants or Skirt', size: 'Various', price: 'R 400' },
  { id: 3, item: 'School Tie', size: 'One size', price: 'R 150' },
  { id: 4, item: 'School Jersey', size: 'Various', price: 'R 350' },
  { id: 5, item: 'School Blazer', size: 'Various', price: 'R 650' },
];

export const galleryItems = [
  { id: 1, title: 'Classroom Learning', category: 'Academics', color: 'bg-emerald-100' },
  { id: 2, title: 'Morning Assembly', category: 'School Life', color: 'bg-white' },
  { id: 3, title: 'Sports Day', category: 'Events', color: 'bg-lime-100' },
  { id: 4, title: 'Creative Projects', category: 'Culture', color: 'bg-teal-100' },
  { id: 5, title: 'Parent Meetings', category: 'Community', color: 'bg-green-100' },
  { id: 6, title: 'Awards Ceremony', category: 'Achievement', color: 'bg-emerald-50' },
];

export const parentActions = [
  'Register children online',
  'Upload proof of payment',
  'Track student information',
  'View balances and fee statements',
  'Download documents',
  'Communicate with the school',
];

export const adminActions = [
  'Add and edit students',
  'Organize students by grade',
  'Post announcements',
  'Upload learner reports',
  'Approve registrations',
  'Manage payments',
  'Restrict finance pages by admin role',
];

export const studentActions = [
  'View student profile by ID number',
  'Access school notices',
  'Download reports',
  'View payment history',
];

export const futureFeatures = [
  'Online classes',
  'SMS and WhatsApp notifications',
  'Attendance system',
  'Timetable system',
  'AI assistant for parents',
  'School mobile app',
  'Online results',
  'Transport tracking',
  'Digital ID cards',
];

export const buildPhases = [
  {
    phase: 'Phase 1',
    title: 'Website foundation',
    items: ['Main website pages', 'School details', 'Events', 'Announcements', 'Contact forms'],
    status: 'In progress',
  },
  {
    phase: 'Phase 2',
    title: 'Parent registration system',
    items: ['Parent accounts', 'Learner applications', 'Document uploads', 'Admissions approval queue'],
    status: 'Scaffolded',
  },
  {
    phase: 'Phase 3',
    title: 'Payment and proof upload system',
    items: ['Fee balances', 'Statement downloads', 'Proof uploads', 'Ozow, PayFast, or Peach Payments'],
    status: 'Scaffolded',
  },
  {
    phase: 'Phase 4',
    title: 'Full school management dashboard',
    items: ['Student records', 'Grades', 'Reports', 'Role-based admin permissions'],
    status: 'Scaffolded',
  },
];

export const parentSummary = {
  children: [
    { id: 'HCA-2026-001', name: 'Amina Mokoena', grade: 'Grade 4', balance: 'R 1,250', status: 'Active' },
    { id: 'HCA-2026-002', name: 'Joshua Mokoena', grade: 'Grade 1', balance: 'R 0', status: 'Active' },
  ],
  documents: ['Admission form', 'Latest fee statement', 'Uniform order form', 'Term calendar'],
  messages: [
    { from: 'School Office', subject: 'Proof of payment received', date: '2026-07-01' },
    { from: 'Grade 4 Teacher', subject: 'Parent meeting slot confirmed', date: '2026-06-27' },
  ],
};

export const adminSummary = {
  stats: [
    { label: 'Students', value: '248' },
    { label: 'Pending registrations', value: '12' },
    { label: 'Unverified payments', value: '18' },
    { label: 'Announcements', value: '6' },
  ],
  students: [
    { id: 'HCA-2026-001', name: 'Amina Mokoena', grade: 'Grade 4', account: 'R 1,250' },
    { id: 'HCA-2026-002', name: 'Joshua Mokoena', grade: 'Grade 1', account: 'R 0' },
    { id: 'HCA-2026-003', name: 'Lerato Dlamini', grade: 'Grade 7', account: 'R 2,100' },
  ],
  roles: [
    { role: 'Principal', access: 'Full system access' },
    { role: 'Finance Admin', access: 'Payments, statements, balances' },
    { role: 'Teacher Admin', access: 'Students, reports, announcements' },
    { role: 'Office Admin', access: 'Admissions and communication only' },
  ],
};

export const demoStudent = {
  id: 'HCA-2026-001',
  name: 'Amina Mokoena',
  grade: 'Grade 4',
  dateOfBirth: '2016-05-12',
  guardian: 'Naledi Mokoena',
  phone: '+27 (0)123 456 7890',
  address: '123 Main Street, City, Province',
  notices: ['Winter uniform reminder', 'Sports day permission form due', 'Term fee statement available'],
  reports: ['Term 1 report.pdf', 'Term 2 progress note.pdf'],
  paymentHistory: [
    { date: '2026-06-30', description: 'Tuition payment', amount: 'R 3,500', status: 'Verified' },
    { date: '2026-05-30', description: 'Tuition payment', amount: 'R 3,500', status: 'Verified' },
    { date: '2026-04-30', description: 'Activity fee', amount: 'R 500', status: 'Verified' },
  ],
};
