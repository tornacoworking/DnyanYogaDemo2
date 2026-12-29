// Static marketing copy and contact details.
// Source: https://dnyanyoga.com (phone, email, campuses, why-choose, learning path, fresher project block).
// Items marked TODO(client) come from the design mock-up and must be confirmed before launch.

export const SITE = {
  name: 'AIS Global',
  tagline: 'Darkness to Light',
  phone: '+49-15210990907',
  phoneDisplay: '+49-15210990907',
  phoneHref: 'tel:+4915210990907',
  whatsappHref: 'https://wa.me/4915210990907',
  email: 'info@aisglobal.com',
  // TODO(client): confirm the exact number of Google reviews (design shows 5,000+; the live page only says 4.8)
  rating: '4.8',
  reviewCount: '5,000+',
}

// TODO(client): the live site shows no social links. Add URLs here and the icons appear in header/footer/contact.
export const SOCIALS = [
  { name: 'YouTube', href: '', icon: 'youtube' },
  { name: 'LinkedIn', href: '', icon: 'linkedin' },
  { name: 'Facebook', href: '', icon: 'facebook' },
  { name: 'Instagram', href: '', icon: 'instagram' },
]

export const CATEGORY_TABS = [
  { key: 'FULL_STACK', label: 'Full Stack' },
  { key: 'DATA_AI', label: 'Data Science & AI' },
  { key: 'SAP', label: 'SAP' },
  { key: 'CLOUD_MORE', label: 'Cloud & More' },
]

export const HIRING_COMPANIES = [
  { name: 'tcs', label: 'tcs', className: 'text-orange-500 lowercase text-3xl font-bold' },
  { name: 'Infosys', label: 'Infosys', className: 'text-sky-700 text-2xl font-medium' },
  { name: 'accenture', label: 'accenture', className: 'text-gray-900 text-xl font-bold lowercase' },
  { name: 'IBM', label: 'IBM', className: 'text-blue-700 text-2xl font-black tracking-[0.2em]' },
  { name: 'Capgemini', label: 'Capgemini', className: 'text-sky-600 text-xl font-semibold' },
  { name: 'Wipro', label: 'WIPRO', className: 'text-gray-800 text-lg font-bold tracking-wider' },
  { name: 'HCL', label: 'HCL', className: 'text-blue-700 text-2xl font-black italic' },
  { name: 'Tech Mahindra', label: 'Tech Mahindra', className: 'text-rose-600 text-lg font-bold' },
]

export const WHY_CHOOSE = [
  { icon: 'book', title: 'Industry Based Course Curriculum', text: 'Syllabus designed around real jobs, including HANA DB administration.' },
  { icon: 'users', title: 'Experienced Faculty From Top MNCs', text: 'Learn from senior consultants who work on live SAP projects.' },
  { icon: 'server', title: 'Work Hands-on with Real Life Projects', text: 'Live SAP installation and post-installation exercises.' },
  { icon: 'briefcase', title: 'Dedicated Placement Cell', text: 'A team focused on getting you interview-ready and placed.' },
  { icon: 'mic', title: 'Mock Interviews', text: 'Technical and HR rounds before the real thing.' },
  { icon: 'file', title: 'Free Professional Resume Preparation', text: 'ATS-friendly resume and LinkedIn profile.' },
]

export const CAREER_PATH = [
  { title: 'Get Trained', text: 'Instructor-led, hands-on sessions.' },
  { title: 'Submit Assignments', text: '30+ practical tasks and case studies.' },
  { title: 'Work on Real-Life Projects', text: 'Full system build with an experience certificate.' },
  { title: 'Placement Support', text: 'Become a certified, interview-ready consultant.' },
  { title: 'Job Readiness', text: 'Mock interviews, drills and resume polish.' },
]

export const FRESHER_PROJECT = {
  title: 'Project With Experience Certificate',
  badge: 'Good opportunity for freshers',
  subtitle: 'Bridge the Gap: From Theory to Industry-Ready',
  points: [
    { title: 'Go Beyond Books', text: 'Apply what you learn on real project scenarios.' },
    { title: 'Meet Employer Expectations', text: 'Work the way companies expect from day one.' },
    { title: 'Build Your Portfolio', text: 'Show concrete project work to recruiters.' },
    { title: 'Accelerate Your Career', text: 'Start your job search with experience on your resume.' },
  ],
  documents: [
    'Appointment letter',
    'Bank statement',
    'Increment letter',
    'Experience letter',
    'HR and Project Manager details',
    'Resignation mail acceptance from HR',
    'Corporate e-mail ID and access',
    'Sample resumes',
    'Form-16',
    'PF account number',
  ],
  verification: ['Email', 'Physical', 'Third Party', 'Telephonic'],
}

// Placement posters hosted with the site (public/images/placements/placement-N.webp)
export const PLACEMENT_COUNT = 24
export const placementImage = (n) => `/images/placements/placement-${n}.webp`
