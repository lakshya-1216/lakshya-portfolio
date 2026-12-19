export const portfolio = {
  name: 'Lakshya Khandelwal',
  initials: 'LK',
  role: 'Computer Science student · Software developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'lakshyakha2810@gmail.com',
  phone: '+91 9929988016',
  resumePath: '/resume.pdf',
  profileImage: '/profile.jpeg',
  headline: 'Lakshya Khandelwal',
  intro: 'Computer Science student. Software developer. Interested in building useful products and understanding the systems behind them.',
  heroKicker: 'Computer Science & Engineering · BMS College of Engineering',
  heroNote: 'B.E. in Computer Science and Engineering at BMS College of Engineering, Bengaluru.',
  about: [
    'I am pursuing Computer Science and Engineering at BMS College of Engineering, where I enjoy moving between the details of implementation and the systems that make useful products work.',
    'My interests span software engineering, full-stack development, backend systems, GenAI and RAG, data structures and algorithms, and system design.',
  ],
  interests: ['Software engineering', 'Full-stack development', 'Backend systems', 'GenAI and RAG', 'Data structures and algorithms', 'System design'],
  education: [
    { degree: 'B.E. · Computer Science and Engineering', institution: 'BMS College of Engineering', duration: 'August 2023 – May 2027', result: 'CGPA 9.25/10.00' },
    { degree: 'Class XII · CBSE', institution: "St. Teresa's School", duration: '2022', result: '92.6%' },
    { degree: 'Class X · CBSE', institution: "St. Teresa's School", duration: '2020', result: '90.8%' },
  ],
  social: {
    github: 'https://github.com/lakshya-1216',
    linkedin: 'https://www.linkedin.com/in/lakshya-khandelwal-ab4a0228b/',
    codolio: '', // Add a verified URL here when available.
  },
  skills: [
    { category: 'Programming Languages', items: ['Java', 'C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { category: 'Frontend Development', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'EJS'] },
    { category: 'Backend Development', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Socket.IO'] },
    { category: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
    { category: 'GenAI & RAG', items: ['LLM APIs', 'Prompt Engineering', 'LangChain', 'Retrieval-Augmented Generation (RAG)', 'Embeddings', 'Vector Databases', 'Semantic Search'] },
    { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'Render', 'Vercel'] },
    { category: 'Core Computer Science', items: ['Data Structures and Algorithms (DSA)', 'Operating Systems (OS)', 'Computer Networks (CN)', 'DBMS', 'Object-Oriented Programming (OOP)', 'Cloud Computing'] },
  ],
  projects: [
    {
      name: 'Workship', number: '001', type: 'WORKSPACE DISCOVERY PLATFORM',
      title: 'Workship — Workspace Discovery Platform',
      description: 'A full-stack workspace discovery platform with separate role-based dashboards for users and hosts.',
      features: ['Separate user and host dashboards', 'Real-time user-to-host chat using Socket.IO', 'OpenStreetMap and Leaflet integration', 'Interactive workspace location maps', 'Location-based routing'],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Leaflet'],
      github: 'https://github.com/lakshya-1216/workship-spaces', live: 'https://workship-1.vercel.app/',
    },
    {
      name: 'Voyage Vibe', number: '002', type: 'TRAVEL PLANNING PLATFORM',
      title: 'Voyage Vibe — Travel Planning Platform',
      description: 'A full-stack travel platform that lets users build holiday packages based on destination and trip duration.',
      features: ['Destination discovery', 'Holiday package management', 'RESTful APIs for destination discovery, package management and booking checkout', 'MongoDB schemas for destinations, packages and user reviews'],
      stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
      github: 'https://github.com/lakshya-1216/voyage_vibe', live: 'https://voyagevibe.onrender.com/',
    },
  ],
  experience: [{
    company: 'FortyUp', role: 'Tech Intern', period: '2026', endDate: 'May 2026', location: 'Bengaluru, India',
    responsibilities: [
      'Developed client-facing web applications, including landing pages, dashboards, e-commerce platforms and internal tools, using React and Node.js.',
      'Built, deployed and maintained the Scan & Pay solution, live at Razorpay’s Bengaluru office and 5+ F&B outlets operated by Orbital Foods across Bengaluru.',
      'Collaborated with a cross-functional team of 12+ members to ship production-ready features on schedule.',
    ],
    highlight: 'Scan & Pay · Live at Razorpay’s Bengaluru office and 5+ Orbital Foods outlets.',
  }],
  leadership: [
    {
      organization: 'Awaara Run Club', role: 'Core Committee Member', period: 'August 2025 – Present', location: 'Bengaluru, India',
      details: ['Manage technical operations for a running community of 500+ registered members.', 'Organise biweekly events with 70–75 active participants.', 'Drove content strategy generating 500K+ social media views in six months.', 'Secured brand collaborations with Third Wave Coffee, Amoeba India, Unived, Juicy Chemistry and others.'],
    },
    {
      organization: 'CodeIO · BMS College of Engineering', role: 'Senior Core Member (Development)', period: 'January 2025 – June 2025', location: 'Bengaluru, India',
      details: ['Mentored junior developers on engineering fundamentals.', "Contributed to the club's core web application.", 'Organised technology workshops and competitive coding events reaching 300+ students.'],
    },
  ],
  contactMessage: 'Computer science, considered carefully. If you have a worthwhile problem to work on, I’d like to hear about it.',
} as const

export type PortfolioProject = (typeof portfolio.projects)[number]
