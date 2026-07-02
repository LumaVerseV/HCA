import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const school = {
  name: 'Harrison Christian Academy',
  tagline: 'Empowering young minds through faith and excellence',
  email: 'info@harrisonca.co.za',
  phone: '+27 (0)123 456 7890',
  website: 'harrisonca.co.za',
  address: 'Main Road, City, Province, South Africa',
  npoNumber: '123456789',
  registrationNumber: 'K123456',
};

const announcements = [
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
];

const events = [
  {
    id: 1,
    title: 'Open Day',
    date: '2026-07-18',
    time: '09:00',
    location: 'School Hall',
    category: 'Admissions',
    description: 'Meet teachers, tour classrooms, and learn about admissions for the next academic year.',
    poster: 'Open day poster ready for upload',
  },
  {
    id: 2,
    title: 'Sports Day',
    date: '2026-08-08',
    time: '08:30',
    location: 'Sports Field',
    category: 'Sports',
    description: 'Inter-house athletics and family activities for all grades.',
    poster: 'Sports day poster ready for upload',
  },
];

const fees = [
  { id: 1, item: 'Tuition Fee', amount: 'R 3,500', period: 'Monthly' },
  { id: 2, item: 'Registration Fee', amount: 'R 850', period: 'Once-off' },
  { id: 3, item: 'Activity Fee', amount: 'R 500', period: 'Annual' },
  { id: 4, item: 'Stationery & Books', amount: 'R 800', period: 'Annual' },
];

const uniforms = [
  { id: 1, item: 'School Shirt', size: 'Various', price: 'R 300' },
  { id: 2, item: 'School Pants or Skirt', size: 'Various', price: 'R 400' },
  { id: 3, item: 'School Tie', size: 'One size', price: 'R 150' },
  { id: 4, item: 'School Jersey', size: 'Various', price: 'R 350' },
  { id: 5, item: 'School Blazer', size: 'Various', price: 'R 650' },
];

const demoStudent = {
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

const parentSummary = {
  children: [
    { id: 'HCA-2026-001', name: 'Amina Mokoena', grade: 'Grade 4', balance: 'R 1,250', status: 'Active' },
    { id: 'HCA-2026-002', name: 'Joshua Mokoena', grade: 'Grade 1', balance: 'R 0', status: 'Active' },
  ],
  documents: ['Admission form', 'Latest fee statement', 'Uniform order form', 'Term calendar'],
};

const adminSummary = {
  stats: [
    { label: 'Students', value: '248' },
    { label: 'Pending registrations', value: '12' },
    { label: 'Unverified payments', value: '18' },
    { label: 'Announcements', value: '6' },
  ],
  restrictedFinanceRoles: ['Principal', 'Finance Admin'],
};

const buildPhases = [
  'Website foundation',
  'Parent registration system',
  'Payment and proof upload system',
  'Full school management dashboard',
];

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.get('/api/school', (req, res) => {
  res.json(school);
});

app.get('/api/admissions', (req, res) => {
  res.json({
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'],
    steps: [
      'Create parent account',
      'Register child online',
      'Upload documents and proof of payment',
      'Admin reviews registration',
      'Parent downloads confirmation',
    ],
  });
});

app.get('/api/events', (req, res) => {
  res.json(events);
});

app.get('/api/announcements', (req, res) => {
  res.json(announcements);
});

app.get('/api/fees', (req, res) => {
  res.json({ fees, paymentGateways: ['Ozow', 'PayFast', 'Peach Payments'] });
});

app.get('/api/uniforms', (req, res) => {
  res.json(uniforms);
});

app.get('/api/gallery', (req, res) => {
  res.json([
    { id: 1, title: 'Classroom Learning', category: 'Academics' },
    { id: 2, title: 'Morning Assembly', category: 'School Life' },
    { id: 3, title: 'Sports Day', category: 'Events' },
  ]);
});

app.get('/api/parent/summary', (req, res) => {
  res.json(parentSummary);
});

app.get('/api/admin/summary', (req, res) => {
  res.json(adminSummary);
});

app.get('/api/students/:studentId', (req, res) => {
  res.json({ ...demoStudent, id: req.params.studentId });
});

app.get('/api/roadmap', (req, res) => {
  res.json({
    phases: buildPhases,
    futureFeatures: [
      'Online classes',
      'SMS and WhatsApp notifications',
      'Attendance system',
      'Timetable system',
      'AI assistant for parents',
      'School mobile app',
      'Online results',
      'Transport tracking',
      'Digital ID cards',
    ],
  });
});

app.post('/api/registrations', (req, res) => {
  res.status(201).json({
    status: 'Pending admin approval',
    reference: `REG-${Date.now()}`,
    registration: req.body,
  });
});

app.post('/api/payments/proof', (req, res) => {
  res.status(201).json({
    status: 'Proof received for finance review',
    reference: `PAY-${Date.now()}`,
    proof: req.body,
  });
});

app.post('/api/contact', (req, res) => {
  res.status(201).json({
    status: 'Message received',
    message: req.body,
  });
});

const errorHandler: express.ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong!' });
};

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
