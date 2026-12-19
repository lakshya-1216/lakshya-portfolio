export const portfolio = {
  name: 'Lakshya Khandelwal',
  initials: 'LK',
  role: 'Software Developer | Full-Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'lakshyakha2810@gmail.com',
  phone: '9929988016',
  resumePath: '/resume.pdf',
  resumeNote: 'Resume PDF is available at public/resume.pdf.',
  profileImage: '/profile.jpeg',
  headline: "Hi, I'm Lakshya. I build things for the web.",
  intro: "I'm a Computer Science and Engineering student and aspiring Software Engineer passionate about building scalable applications, developing meaningful products, and solving challenging engineering problems.",
  about: [
    "I'm Lakshya Khandelwal, a Computer Science and Engineering student at B.M.S. College of Engineering, Bengaluru.",
    "I'm interested in software engineering, full-stack development, backend engineering, databases, and problem-solving. I enjoy building practical applications and understanding how systems work behind the scenes.",
    'My current focus is strengthening my software engineering fundamentals while building projects that solve real-world problems.',
  ],
  education: [
    { degree: 'B.E. in Computer Science and Engineering', institution: 'B.M.S. College of Engineering, Bengaluru', duration: 'August 2023 – May 2027', result: 'CGPA 9.25/10' },
    { degree: 'Class XII · 92.6%', institution: "St. Teresa's School, Jaipur", duration: '2022', result: '' },
    { degree: 'Class X · 90.8%', institution: "St. Teresa's School, Jaipur", duration: '2020', result: '' },
  ],
  social: {
    github: 'https://github.com/lakshya-1216',
    linkedin: 'https://www.linkedin.com/in/lakshya-khandelwal-ab4a0228b/',
  },
  skills: [
    { category: 'Programming languages', items: ['Java', 'C++', 'C', 'Python', 'JavaScript', 'TypeScript'] },
    { category: 'Frontend development', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Backend development', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Socket.IO'] },
    { category: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
    { category: 'Tools & platforms', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Render'] },
  ],
  projects: [
    { name: 'WorkShip', number: '01', type: 'WEB PLATFORM', description: 'A workspace booking platform connecting people with places to work. Built around a clear booking flow, authenticated accounts, backend APIs, and database integration.', features: ['Workspace discovery & booking', 'Authentication and backend APIs', 'Database integration'], stack: ['React', 'Node.js', 'Express', 'MongoDB'], github: 'https://github.com/lakshya-1216/workship-spaces', live: 'https://workship-1.vercel.app/', art: 'workship' },
    { name: 'Voyage Vibe', number: '02', type: 'TRAVEL PLANNING', description: 'A travel itinerary planning website for discovering destinations and shaping a trip through interactive pages and backend functionality.', features: ['Destination discovery', 'Interactive travel planning', 'Backend functionality'], stack: ['React', 'JavaScript', 'Node.js'], github: 'https://github.com/lakshya-1216/voyage_vibe', live: '', art: 'voyage' },
    { name: 'Awaara Run Club', number: '03', type: 'COMMUNITY PLATFORM', description: 'A digital home for a running community, helping bring members together around a shared love of running.', features: ['Running community platform', '500+ registered members'], stack: ['Web development', 'Community'], github: '', live: '', art: 'awaara' },
  ],
  experience: [{ company: 'FortyUp', role: 'Technical Internship', period: '', description: '' }],
  achievements: [
    { number: '01', title: 'Scan & Pay solution', detail: "A Scan & Pay solution used at Razorpay's Bengaluru office and 5+ F&B outlets.", metric: '5+ outlets' },
    { number: '02', title: 'Awaara Run Club', detail: 'Built and grew a running community with more than 500 registered members.', metric: '500+ members' },
  ],
  contactMessage: "Have a project in mind, or want to talk about software engineering? I'm open to freelance collaborations and software engineering opportunities.",
} as const

export type PortfolioProject = (typeof portfolio.projects)[number]
