/**
 * Centralized portfolio data for Shahzad Khan.
 * All personal info, portraits, resume, projects, internships, achievements,
 * certifications (reused by ID across sections — zero duplicates!), education,
 * and services live here.
 */

const certPath = (fileName) => `/certificates/${encodeURIComponent(fileName)}`;

export const personalInfo = {
  name: 'Shahzad Khan',
  title: 'Aspiring Software Developer',
  availability: 'Available for Work & Internships',
  location: 'Bihiya, Bhojpur, Bihar, India',
  university: 'Amity University, Patna',
  degree: 'Bachelor of Computer Applications',
  academicSession: '2024–2027',
  cgpa: '7.72',
  expectedGraduation: 'June 2027',
  email: 'modlershahzad@gmail.com',
  // Mobile number intentionally kept private.
  profileImage: '/images/profile.png',
  profileImageAlt: 'Shahzad Khan — Aspiring Software Developer',
  aboutImage: '/images/about.png',
  aboutImageAlt: 'Shahzad Khan — About section portrait',
  hackathonBadge: 'ET-AI Hackathon 2026 Semi-Finalist',

  interests: [
    'Web Development',
    'Database Management',
    'AI-Powered Applications',
    'Software Development',
  ],

  heroIntro:
    "I'm a BCA undergraduate at Amity University, Patna. I enjoy building web applications, exploring AI, and turning everyday problems into practical software solutions.",

  resume: {
    fileUrl: '/resume/Shahzad-Khan-Resume.pdf',
    fileName: 'Shahzad-Khan-Resume.pdf',
    summary:
      'BCA undergraduate at Amity University, Patna (2024–2027, CGPA 7.72) building practical web applications, database systems, and AI-powered academic projects.',
  },
};

export const socialLinks = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/shahzad-khan-11' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/shahzad-khann/' },
  { id: 'email', label: 'Email', url: 'mailto:modlershahzad@gmail.com' },
  { id: 'fiverr', label: 'Fiverr', url: 'https://www.fiverr.com/shahzadd_khann' },
];

export const primaryNavLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const moreNavLinks = [
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'languages-anchor', label: 'Languages', href: '#languages-anchor' },
];

export const aboutContent = {
  heading: 'About Me',
  paragraphs: [
    "I'm Shahzad Khan, a BCA undergraduate at Amity University, Patna, with a keen interest in software development, web technologies, artificial intelligence, and database management.",
    'I enjoy building practical applications and understanding how different technologies work together. My academic projects include a Smart Waste Management System and BrandPulse AI, a platform for brand reputation monitoring and sentiment analysis.',
    'Through my training and internships in C++ and Oracle Database, as well as Agentic AI and Automation, I have gained practical exposure to software development and emerging technologies. Participating in hackathons and technical competitions has also helped me develop my problem-solving, teamwork, and communication skills.',
    "I believe in continuous learning and improving through hands-on experience. I'm currently exploring opportunities in software development, internships, entry-level roles, and freelance projects where I can contribute, learn, and grow professionally.",
  ],
  details: [
    { label: 'Name', value: 'Shahzad Khan' },
    { label: 'Location', value: 'Bihiya, Bhojpur, Bihar, India' },
    { label: 'University', value: 'Amity University, Patna' },
    { label: 'Degree', value: 'Bachelor of Computer Applications' },
    { label: 'Academic Session', value: '2024–2027' },
    { label: 'CGPA', value: '7.72' },
    { label: 'Expected Graduation', value: 'June 2027' },
  ],
  languages: [
    { name: 'Hindi', level: 'Native' },
    { name: 'Bhojpuri', level: 'Native' },
    { name: 'English', level: 'Basic, currently improving' },
    { name: 'French', level: 'Basic' },
  ],
  softSkills: [
    'Problem Solving',
    'Teamwork',
    'Communication',
    'Time Management',
  ],
};

export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming',
    items: [
      { name: 'C', icon: 'c', status: 'familiar' },
      { name: 'C++', icon: 'cpp', status: 'familiar' },
      { name: 'Java', icon: 'java', status: 'familiar' },
      { name: 'Python', icon: 'python', status: 'learning' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    items: [
      { name: 'HTML5', icon: 'html5', status: 'familiar' },
      { name: 'CSS3', icon: 'css3', status: 'familiar' },
      { name: 'JavaScript', icon: 'javascript', status: 'familiar' },
      { name: 'React.js', icon: 'react', status: 'learning' },
      { name: 'PHP', icon: 'php', status: 'familiar' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'MySQL', icon: 'mysql', status: 'familiar' },
      { name: 'Oracle', icon: 'oracle', status: 'familiar' },
      { name: 'MongoDB', icon: 'mongodb', status: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'GitHub', icon: 'github', status: 'familiar' },
      { name: 'VS Code', icon: 'vscode', status: 'familiar' },
      { name: 'XAMPP', icon: 'xampp', status: 'familiar' },
    ],
  },
];

export const additionalSkillsLine =
  'Additional Skills: Canva, Microsoft Office and Data Entry.';

export const projects = [
  {
    id: 'brandpulse-ai',
    indexLabel: '01',
    featured: true,
    title: 'BrandPulse AI',
    role: 'Team Leader – Full-Stack & AI Integration',
    projectType: 'BCA NTCC Minor Project, Amity University Patna',
    category: 'Featured Project • AI Brand Intelligence',
    duration: 'June 2026 – August 2026',
    status: 'Deployed',
    caseStudyPdf: '/projects/BrandPulse_AI_Project_Showcase.pdf',
    caseStudyFileName: 'BrandPulse_AI_Project_Showcase.pdf',
    caseStudyLabel: '15 Pages • Project Showcase',
    shortDescription:
      'An AI-powered brand intelligence platform for monitoring brand mentions, analyzing sentiment and identifying emerging reputation risks.',
    fullDescription:
      'Built as our BCA NTCC Minor Project at Amity University Patna, BrandPulse AI helps teams monitor brand mentions, analyze sentiment via Google Gemini AI, track news coverage, and review insights inside an interactive dashboard with JWT authentication.',
    challenges:
      'Integrating Google Gemini AI sentiment analysis and NewsAPI/RSS feeds reliably behind authenticated REST endpoints while keeping the dashboard clear and responsive.',
    cardTech: ['React 19', 'TypeScript', 'MongoDB Atlas', 'Gemini AI'],
    allTech: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Google Gemini AI',
      'Tailwind CSS',
      'Recharts',
    ],
    features: [
      'Brand monitoring',
      'AI-powered sentiment analysis',
      'News monitoring (NewsAPI & RSS)',
      'JWT authentication',
      'Password recovery',
      'Profile management',
      'Email notifications',
      'Interactive dashboard',
    ],
    laptopImage: '/images/projects/brandpulse/overview-dashboard.png',
    images: [
      {
        src: '/images/projects/brandpulse/overview-dashboard.png',
        alt: 'BrandPulse AI Overview Dashboard screenshot',
        caption: 'Overview Dashboard — Real-time Brand Health Index (66%) & Reputation Posture',
        illustrative: false,
      },
      {
        src: '/images/projects/brandpulse/my-brands.png',
        alt: 'BrandPulse AI My Brands workspace screenshot',
        caption: 'My Brands — Multi-Brand Workspaces & Metrics',
        illustrative: false,
      },
      {
        src: '/images/projects/brandpulse/news-media.png',
        alt: 'BrandPulse AI News and Media sentiment feed screenshot',
        caption: 'News & Media — NewsAPI & RSS Sentiment Feed',
        illustrative: false,
      },
      {
        src: '/images/projects/brandpulse/public-homepage.jpg',
        alt: 'BrandPulse AI Public Homepage screenshot',
        caption: 'Public Homepage — Hero & Intelligence Core',
        illustrative: false,
      },
      {
        src: '/images/projects/brandpulse/interactive-core.jpg',
        alt: 'BrandPulse AI Interactive Core signal flow screenshot',
        caption: 'Interactive Core — Signal Flow Visualization',
        illustrative: false,
      },
      {
        src: '/images/projects/brandpulse/auth-ui.png',
        alt: 'BrandPulse AI JWT Sign-In interface screenshot',
        caption: 'Authentication UI — JWT Sign-In & Access Control',
        illustrative: false,
      },
    ],
    liveUrl: 'https://brandpulse-ai-three.vercel.app/',
    githubUrl: 'https://github.com/shahzad-khan-11/BrandPulse-AI',
  },
  {
    id: 'smart-waste-management',
    indexLabel: '02',
    featured: false,
    title: 'Smart Waste Management System',
    category: 'Web & Database Application',
    duration: 'June 2025 – August 2025',
    status: 'Completed',
    shortDescription:
      'A web application for garbage pickup requests, complaint management and administrative tracking.',
    fullDescription:
      'A web-based platform allowing residents to request garbage pickups, submit complaints, follow request status with email notifications, and leave feedback, managed through an administrator dashboard backed by Oracle 19c.',
    challenges:
      'Integrating PHP workflows with an Oracle 19c relational schema locally in XAMPP and keeping pickup and complaint states synchronized.',
    cardTech: ['HTML', 'CSS', 'PHP', 'Oracle 19c'],
    allTech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Oracle 19c', 'XAMPP'],
    features: [
      'Pickup requests',
      'Request tracking',
      'Complaint management',
      'Feedback management',
      'Email notifications',
      'Admin dashboard',
    ],
    images: [
      {
        src: '/images/projects/smart-waste/preview.svg',
        alt: 'Smart Waste Management System interface preview',
        caption: 'Illustrative preview — replace with live screenshots',
        illustrative: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'downtime-tracker',
    indexLabel: '03',
    featured: false,
    title: 'Public Service Downtime and Impact Tracker',
    category: 'Civic Web Application',
    duration: 'December 2025 – January 2026',
    status: 'In Development',
    shortDescription:
      'A system designed to report and monitor electricity and water service interruptions.',
    fullDescription:
      'An ongoing project focused on reporting electricity outages, tracking water service availability, recording outage history, and supporting administrative coordination using MySQL.',
    challenges:
      'Structuring clean MySQL tables for multi-utility outage histories while keeping reporting simple on mobile and desktop.',
    cardTech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    allTech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'XAMPP'],
    features: [
      'Electricity outage reporting',
      'Water service tracking',
      'Service availability views',
      'Administrative management',
      'Outage history',
    ],
    images: [
      {
        src: '/images/projects/downtime-tracker/preview.svg',
        alt: 'Public Service Downtime and Impact Tracker preview',
        caption: 'Illustrative preview — replace with live screenshots',
        illustrative: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ewaste-finder',
    indexLabel: '04',
    featured: false,
    title: 'E-Waste Drop-Off Finder',
    category: 'Location-Based Web App',
    duration: 'October 2025 – November 2025',
    status: 'Completed',
    shortDescription:
      'A location-based web application for finding electronic waste collection and recycling centers.',
    fullDescription:
      'A web application helping users search nearby electronic waste recycling centers, view disposal details stored in MySQL, and explore locations through interactive map integration.',
    challenges:
      'Pairing location search cleanly with MySQL recycling center records and embedded map pins.',
    cardTech: ['HTML', 'CSS', 'MySQL', 'Maps API'],
    allTech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Maps API'],
    features: [
      'Location-based searching',
      'Recycling center information',
      'Maps integration',
      'E-waste disposal assistance',
    ],
    images: [
      {
        src: '/images/projects/ewaste-finder/preview.svg',
        alt: 'E-Waste Drop-Off Finder interface preview',
        caption: 'Illustrative preview — replace with live screenshots',
        illustrative: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
  },
];

/**
 * Single source of truth for ALL 20 certificates & credentials:
 * - 17 verified original certificate images preserved with exact filenames in public/certificates/
 * - 3 existing genuine Google Cloud certifications (text-only until images are supplied)
 * Referenced by ID from Experience, Achievements, and Education so nothing is ever duplicated.
 */
export const certifications = [
  // === Featured 6 shown initially in gallery ===
  {
    id: 'et-ai-hackathon',
    featured: true,
    category: 'Hackathons',
    provider: 'The Economic Times',
    title: 'ET-AI Hackathon 2026 — Semi-Finalist',
    issued: '7 May 2026',
    credentialId: '',
    previewImage: certPath('ET-AI_Hackathon_2026_Certificate_Shahzad_Khan_page-0001 - Copy.jpg'),
    downloadFileName: 'ET-AI_Hackathon_2026_Certificate_Shahzad_Khan_page-0001 - Copy.jpg',
    badge: 'Semi-Finalist',
    verifyUrl: '',
  },
  {
    id: 'internnexus-agentic-ai',
    featured: true,
    category: 'Internships',
    provider: 'InternNexus TechHub, Patna',
    title: 'Agentic AI & Automation',
    issued: '10 June 2026 – 21 July 2026',
    credentialId: 'INTHP-STCIP-0626-520',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.04 PM (2).jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.04 PM (2).jpeg',
    badge: 'Grade A',
    verifyUrl: '',
  },
  {
    id: 'hr-react',
    featured: true,
    category: 'HackerRank',
    provider: 'HackerRank',
    title: 'Frontend Developer (React)',
    issued: '05 March 2026',
    credentialId: 'E0277BC93E4D',
    previewImage: certPath('frontend_developer_react certificate_page-0001.jpg'),
    downloadFileName: 'frontend_developer_react certificate_page-0001.jpg',
    verifyUrl: '',
  },
  {
    id: 'rfsa-ai-ml',
    featured: true,
    category: 'Reliance Foundation',
    provider: 'Reliance Foundation Skilling Academy',
    title: 'AI-Machine Learning Engineer Certificate Course',
    issued: '19 April 2026',
    credentialId: 'RFSA000478196',
    previewImage: certPath('course_certificate_page-0001.jpg'),
    downloadFileName: 'course_certificate_page-0001.jpg',
    verifyUrl: '',
  },
  {
    id: 'internnexus-cpp-oracle',
    featured: true,
    category: 'Internships',
    provider: 'InternNexus TechHub, Patna',
    title: 'Mastering C++ OOP & Oracle DB',
    issued: '30 June 2025 – 13 August 2025',
    credentialId: 'INTHP-STCIP-0625-200',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.05 PM.jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.05 PM.jpeg',
    verifyUrl: '',
  },
  {
    id: 'adca-redacted',
    featured: true,
    category: 'Academic',
    provider: 'Micro Computer Education Center',
    title: 'Advanced Diploma in Computer Applications (ADCA)',
    issued: 'May 2022 – May 2023',
    credentialId: '',
    // Redacted screenshot only — sensitive DOB, Reg No, Enrollment No & Photo black-boxed.
    previewImage: certPath('Screenshot 2026-12-30 233916.png'),
    downloadFileName: 'ADCA-Redacted.png',
    badge: '85.25% • Grade A',
    verifyUrl: '',
  },

  // === HackerRank ===
  {
    id: 'hr-python',
    featured: false,
    category: 'HackerRank',
    provider: 'HackerRank',
    title: 'Python (Basic)',
    issued: '06 March 2026',
    credentialId: '28B90958330E',
    previewImage: certPath('python_basic certificate_page-0001.jpg'),
    downloadFileName: 'python_basic certificate_page-0001.jpg',
    verifyUrl: '',
  },
  {
    id: 'hr-java',
    featured: false,
    category: 'HackerRank',
    provider: 'HackerRank',
    title: 'Java (Basic)',
    issued: '06 March 2026',
    credentialId: '854765CB3739',
    previewImage: certPath('java_basic certificate_page-0001.jpg'),
    downloadFileName: 'java_basic certificate_page-0001.jpg',
    verifyUrl: '',
  },
  {
    id: 'hr-css',
    featured: false,
    category: 'HackerRank',
    provider: 'HackerRank',
    title: 'CSS (Basic)',
    issued: '06 March 2026',
    credentialId: 'C72C4624DE3E',
    previewImage: certPath('css certificate_page-0001.jpg'),
    downloadFileName: 'css certificate_page-0001.jpg',
    verifyUrl: '',
  },

  // === Reliance Foundation ===
  {
    id: 'rfsa-ai',
    featured: false,
    category: 'Reliance Foundation',
    provider: 'Reliance Foundation Skilling Academy',
    title: 'Artificial Intelligence',
    issued: '20 April 2026',
    credentialId: 'RFSA000479237',
    previewImage: certPath('Artificial Intelligence.jpg'),
    downloadFileName: 'Artificial Intelligence.jpg',
    verifyUrl: '',
  },
  {
    id: 'rfsa-python',
    featured: false,
    category: 'Reliance Foundation',
    provider: 'Reliance Foundation Skilling Academy',
    title: 'Python Programming',
    issued: '20 April 2026',
    credentialId: 'RFSA000479166',
    previewImage: certPath('course_certificate (1).jpg'),
    downloadFileName: 'course_certificate (1).jpg',
    verifyUrl: '',
  },

  // === Academic & Workshops ===
  {
    id: 'swayam-dm',
    featured: false,
    category: 'Academic',
    provider: 'SWAYAM • Osmania University',
    title: 'Disaster Management',
    issued: '22 January 2026',
    credentialId: '',
    // Roll No omitted from public metadata for privacy.
    note: '5 Credits • Score: 67%',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.07 PM.jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.07 PM.jpeg',
    verifyUrl: '',
  },
  {
    id: 'techphilia-8',
    featured: false,
    category: 'Workshops',
    provider: 'Amity Institute of Information Technology, Patna',
    title: 'Techphilia 8.0 — Technical Workshop',
    issued: '21–23 April 2025',
    credentialId: 'AUP/AIIT/TECHPHILIA 8.0/WS01',
    note: 'Topics: Generative AI, IoT and Cybersecurity',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.04 PM.jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.04 PM.jpeg',
    badge: 'Participant',
    verifyUrl: '',
  },

  // === Hackathons & Competitions ===
  {
    id: 'sih-internal-2026',
    featured: false,
    category: 'Hackathons',
    provider: 'Amity University, Patna',
    title: 'Internal Smart India Hackathon 2026',
    issued: '26 August 2026',
    credentialId: '',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.04 PM (1).jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.04 PM (1).jpeg',
    badge: 'Participant',
    verifyUrl: '',
  },
  {
    id: 'hack-in-hills-26',
    featured: false,
    category: 'Hackathons',
    provider: "Hack in Hills '26 • Powered by TinyFish",
    title: "Hack in Hills '26",
    issued: '',
    credentialId: '',
    note: 'Team: The Legends',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.30.01 PM.jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.30.01 PM.jpeg',
    badge: 'Participant',
    verifyUrl: '',
  },
  {
    id: 'thrillanza-1',
    featured: false,
    category: 'Hackathons',
    provider: 'Amity University, Patna',
    title: 'Thrillanza 1.0 — Vibe Coding',
    issued: '28–29 September 2026',
    credentialId: '',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.06 PM (1).jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.06 PM (1).jpeg',
    badge: 'Participant',
    verifyUrl: '',
  },
  {
    id: 'innovation-by-design',
    featured: false,
    category: 'Hackathons',
    provider: 'Amity University, Patna',
    title: 'Innovation by Design Competition',
    issued: '14 May 2025',
    credentialId: '',
    note: 'National Technology Day',
    previewImage: certPath('WhatsApp Image 2026-12-30 at 11.29.06 PM.jpeg'),
    downloadFileName: 'WhatsApp Image 2026-12-30 at 11.29.06 PM.jpeg',
    badge: 'Participant',
    verifyUrl: '',
  },

  // === Preserved Existing Google Cloud Certifications (text-only until files supplied) ===
  {
    id: 'gc-digital-transform',
    featured: false,
    category: 'Google Cloud',
    provider: 'Google Cloud',
    title: 'Digital Transformation with Google Cloud',
    issued: 'July 2026',
    credentialId: '',
    previewImage: '',
    verifyUrl: '',
  },
  {
    id: 'gc-data-transform',
    featured: false,
    category: 'Google Cloud',
    provider: 'Google Cloud',
    title: 'Exploring Data Transformation with Google Cloud',
    issued: 'July 2026',
    credentialId: '',
    previewImage: '',
    verifyUrl: '',
  },
  {
    id: 'gc-ai',
    featured: false,
    category: 'Google Cloud',
    provider: 'Google Cloud',
    title: 'Innovating with Google Cloud Artificial Intelligence',
    issued: 'July 2026',
    credentialId: '',
    previewImage: '',
    verifyUrl: '',
  },
];

export const getCertificateById = (id) =>
  certifications.find((cert) => cert.id === id) || null;

/**
 * Dedicated Experience & Internships timeline.
 * Attendance percentage intentionally omitted from public cards.
 */
export const internships = [
  {
    id: 'exp-agentic-ai',
    title: 'Agentic AI & Automation',
    organization: 'InternNexus TechHub, Patna',
    type: 'Training Cum Internship',
    duration: '10 June 2026 – 21 July 2026',
    grade: 'Grade: A',
    status: 'Completed',
    description:
      'Completed a training and internship program in Agentic AI and Automation, gaining exposure to AI-driven workflows and automation concepts.',
    certificateId: 'internnexus-agentic-ai',
  },
  {
    id: 'exp-cpp-oracle',
    title: 'Mastering C++ OOP & Oracle DB',
    organization: 'InternNexus TechHub, Patna',
    type: 'Training Cum Internship',
    duration: '30 June 2025 – 13 August 2025',
    grade: '',
    status: 'Completed',
    description:
      'Completed practical training in C++ programming, object-oriented programming concepts and Oracle database management.',
    certificateId: 'internnexus-cpp-oracle',
  },
];

/**
 * Achievements & Hackathons (distinct tiers: major | milestone | participant).
 * Glitch Hackathon is kept as an achievement only — NOT counted as a certificate.
 */
export const achievements = [
  {
    id: 'ach-et-ai',
    tier: 'major',
    badge: 'Semi-Finalist',
    title: 'ET-AI Hackathon 2026',
    organization: 'The Economic Times',
    date: '7 May 2026',
    description:
      'Recognized as a Semi-Finalist in the ET-AI Hackathon 2026, organized by The Economic Times.',
    certificateId: 'et-ai-hackathon',
  },
  {
    id: 'ach-glitch',
    tier: 'milestone',
    badge: 'Phase 3',
    title: 'Glitch Hackathon',
    organization: 'Amity University, Patna',
    date: '',
    description:
      'Advanced to Phase 3 in Glitch Hackathon, organized by Amity University, Patna.',
    certificateId: '',
  },
  {
    id: 'ach-sih',
    tier: 'participant',
    badge: 'Participant',
    title: 'Internal Smart India Hackathon 2026',
    organization: 'Amity University, Patna',
    date: '26 August 2026',
    description: '',
    certificateId: 'sih-internal-2026',
  },
  {
    id: 'ach-hack-in-hills',
    tier: 'participant',
    badge: 'Participant',
    title: "Hack in Hills '26",
    organization: 'Powered by TinyFish • Team: The Legends',
    date: '',
    description: '',
    certificateId: 'hack-in-hills-26',
  },
  {
    id: 'ach-thrillanza',
    tier: 'participant',
    badge: 'Participant',
    title: 'Thrillanza 1.0 — Vibe Coding',
    organization: 'Amity University, Patna',
    date: '28–29 September 2026',
    description: '',
    certificateId: 'thrillanza-1',
  },
  {
    id: 'ach-innovation-design',
    tier: 'participant',
    badge: 'Participant',
    title: 'Innovation by Design Competition',
    organization: 'National Technology Day • Amity University, Patna',
    date: '14 May 2025',
    description: '',
    certificateId: 'innovation-by-design',
  },
];

export const education = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications',
    institution: 'Amity University, Patna',
    meta: '2024–2027 • Expected Graduation: June 2027',
    metric: 'CGPA: 7.72',
    status: 'Pursuing',
    subjects: [],
    certificateId: '',
  },
  {
    id: 'adca',
    degree: 'Advanced Diploma in Computer Applications (ADCA)',
    institution: 'Micro Computer Education Center',
    meta: '1 Year • May 2022 – May 2023 • Marks: 341/400',
    metric: '85.25% (Grade A)',
    status: 'Completed',
    subjects: [
      'Computer Fundamentals',
      'Windows and Internet',
      'Microsoft Office',
      'Tally ERP 9.0',
      'Desktop Publishing',
      'Photoshop and CorelDRAW',
    ],
    certificateId: 'adca-redacted',
  },
  {
    id: 'class-xii',
    degree: 'Higher Secondary Education — Science (Class XII)',
    institution: 'Dr. K. K. Mandal College, Jagdishpur, Bhojpur',
    meta: 'BSEB • 2023',
    metric: '60.20%',
    status: 'Completed',
    subjects: [],
    certificateId: '',
  },
  {
    id: 'class-x',
    degree: 'Secondary Education (Class X)',
    institution: 'S S School, Bikramganj, Rohtas',
    meta: 'BSEB • 2021',
    metric: '67%',
    status: 'Completed',
    subjects: [],
    certificateId: '',
  },
];

export const services = [
  {
    id: 'web-dev',
    title: 'Website Development',
    icon: 'Globe',
    description:
      'Responsive websites and personal portfolios using HTML, CSS and JavaScript.',
  },
  {
    id: 'db-backend',
    title: 'Database and Backend Support',
    icon: 'Database',
    description:
      'Basic PHP functionality, SQL queries and database integration for suitable projects.',
  },
  {
    id: 'design',
    title: 'Graphic and Presentation Design',
    icon: 'Palette',
    description:
      'Canva graphics, presentations and simple visual design work.',
  },
  {
    id: 'office',
    title: 'Data Entry and Microsoft Office',
    icon: 'FileSpreadsheet',
    description:
      'Document formatting, spreadsheet organization, typing and data entry.',
  },
];

export const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
};

export function isEmailJsConfigured() {
  return Boolean(
    emailJsConfig.serviceId && emailJsConfig.templateId && emailJsConfig.publicKey
  );
}
