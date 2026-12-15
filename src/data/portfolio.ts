import type { PortfolioContent } from './types'

export const portfolio: PortfolioContent = {
  meta: {
    title: 'Rohit Kumar — Full Stack Developer',
    description:
      'Rohit Kumar is a B.Tech Information Technology student and aspiring Full Stack Developer. Explore his skills, projects, education and development journey.',
    keywords: [
      'Rohit Kumar',
      'Full Stack Developer',
      'React Developer',
      'B.Tech Information Technology',
      'Portfolio',
      'Web Developer',
    ],
  },
  person: {
    name: 'Rohit Kumar',
    initials: 'RK',
    role: 'Full Stack Developer',
    location: 'Patna, Bihar, India',
    email: '8555rjkumar@gmail.com',
    phone: '+91 7033882591',
    phoneHref: '+917033882591',
    status: 'Available for opportunities',
    resumeUrl: '/Rohit-Kumar-Resume.pdf',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
    heroHeading: 'Building Digital Experiences That Make an Impact.',
    heroIntro:
      "Hi, I'm Rohit Kumar, a passionate Full Stack Developer who loves transforming ideas into modern, responsive and functional web applications.",
    aboutHeading: 'A Little About Me',
    aboutDescription:
      "I'm Rohit Kumar, a B.Tech Information Technology student and aspiring Full Stack Developer. I enjoy creating user-friendly websites, developing interactive applications and learning modern web technologies. I continuously work on improving my development skills through practical projects and learning.",
  },
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: {
    Frontend: [
      { name: 'HTML5', category: 'Frontend', icon: 'html' },
      { name: 'CSS3', category: 'Frontend', icon: 'css' },
      { name: 'JavaScript', category: 'Frontend', icon: 'javascript' },
      { name: 'ReactJS', category: 'Frontend', icon: 'react' },
    ],
    Programming: [
      { name: 'C', category: 'Programming', icon: 'c' },
      { name: 'C++', category: 'Programming', icon: 'cpp' },
    ],
    Tools: [
      { name: 'Git', category: 'Tools', icon: 'git' },
      { name: 'GitHub', category: 'Tools', icon: 'github' },
      { name: 'VS Code', category: 'Tools', icon: 'vscode' },
    ],
    Learning: [
      { name: 'MongoDB', category: 'Learning', icon: 'mongodb' },
      { name: 'Express.js', category: 'Learning', icon: 'express' },
      { name: 'Node.js', category: 'Learning', icon: 'node' },
    ],
  },
  projects: [
    {
      id: 'buzz-chat',
      title: 'Buzz Chat',
      description:
        'A real-time chat application where users can join rooms and communicate with one another. Features include user authentication, message history, and a clean conversational interface.',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
      illustration: 'chat',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'smart-electricity-billing',
      title: 'Smart Electricity Billing System',
      description:
        'A web-based electricity billing management system designed to simplify bill generation, payment tracking and usage analytics, with a focus on accessibility for rural areas.',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      illustration: 'billing',
      liveUrl: null,
      githubUrl: null,
    },
  ],
  education: [
    {
      degree: 'B.Tech — Information Technology',
      institution: 'Rungta College of Engineering and Technology',
      location: 'Bhilai, Chhattisgarh',
      period: '2022 – 2026',
      icon: 'degree',
    },
  ],
  certification: {
    title: 'MERN Stack Certification',
    issuer: 'Coding Spoon',
    icon: 'certificate',
  },
  journeyItems: [
    'Started my development journey with C and C++ programming fundamentals during my B.Tech studies.',
    'Built a strong foundation in HTML5, CSS3 and JavaScript, creating responsive web interfaces.',
    'Explored ReactJS for building component-driven, interactive user interfaces.',
    'Developed practical projects like Buzz Chat and Smart Electricity Billing System to apply my learning.',
    'Earned a MERN Stack Certification to deepen my full stack development knowledge.',
    'Currently learning MongoDB, Express.js and Node.js to become a well-rounded Full Stack Developer.',
  ],
}
