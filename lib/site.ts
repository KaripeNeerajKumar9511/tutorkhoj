export const site = {
  name: 'TutorKhoj Private Limited',
  shortName: 'TutorKhoj',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.yourdomain.com',
  phone: '8790900881',
  address: 'F.No: 202, Serenity Diamond, P.No.: 160/161, Gopanpally, Lingampalli, Serilingampally, K.V. Rangareddy, Hyderabad, Telangana, 500019, India.',
};

export const products = [
  { name: 'FindMyGuru', category: 'Teacher Discovery & Education Marketplace', tagline: 'Connecting Students with the Right Educators.', description: 'A digital teacher discovery and education marketplace that helps students connect with teachers and educational institutions across various subjects, academic levels and learning domains.', capabilities: ['Teacher and institute discovery', 'Digital educator profiles', 'Course and learning program listings', 'Student-teacher connectivity', 'A digital presence for educators'], url: 'https://www.findmyguru.com', mark: 'FMG', icon: '/FindMyGuru-Icon-Transparent.png', wide: false, tone: 'blue' },
  { name: 'Teachnow', category: 'Education Recruitment Platform', tagline: 'Connecting Educational Institutions with Teaching Talent.', description: 'A dedicated digital recruitment platform designed to connect educational institutions with teaching professionals and make education-sector recruitment more accessible.', capabilities: ['Teaching job listings', 'Teacher profile discovery', 'Recruitment opportunities for institutions', 'Digital job application processes', 'Employment connectivity in education'], url: 'https://www.teachnow.in', mark: 'TN', icon: '/TeachNow%20Logo%20in%20Navy%20and%20Blue.png', wide: true, tone: 'mint' },
  { name: 'Allexamquestions', category: 'Digital Examination Preparation Platform', tagline: 'Supporting Students Through Structured Digital Learning Resources.', description: 'An online examination preparation platform designed to support students through structured question banks and digital learning resources.', capabilities: ['Digital question banks', 'Examination preparation resources', 'Subject-wise learning materials', 'Structured practice resources', 'Online access to educational content'], url: 'https://www.allexamquestions.com', mark: 'AEQ', icon: '/allexamqestions-icon.png', wide: false, tone: 'lavender' },
  { name: 'SkillVedika', category: 'Professional Training & Skill Development', tagline: 'Building Skills for the Future of Technology.', description: 'A technology training and professional skill development platform focused on helping individuals develop industry-relevant technical capabilities.', capabilities: ['IT and technology training', 'Emerging technology programs', 'Professional skill development', 'Corporate training programs', 'Industry-oriented learning opportunities'], url: 'https://www.skillvedika.com', mark: 'SV', icon: '/SkillVedika-Icon.png', wide: false, tone: 'peach' },
];

export const navigation = [
  { label: 'Home', href: '/' }, { label: 'About Us', href: '/about' },
  { label: 'Our Products', href: '/products' }, { label: 'Innovation & Technology', href: '/innovation' },
  { label: 'Contact Us', href: '/contact' },
];
