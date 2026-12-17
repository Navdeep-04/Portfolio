export const PROFILE = {
  name: 'Navdeep S',
  role: 'Software Developer',
  location: 'Chennai, India',
  email: 'navdeep638095@gmail.com',
  phone: '+91-63809 55581',
  github: 'https://github.com/Navdeep-04',
  linkedin: 'https://www.linkedin.com/in/navdeep-s-4a62052a4/',
  leetcode: 'https://leetcode.com/u/Navdeep11/',
  summary:
    'Software Engineering graduate (B.Tech IT, 8.23 CGPA) with 200+ DSA problems solved and hands-on Product Engineering internship experience at Matrimony.com. Experienced in building secure, scalable backend services, optimizing Redis caching, and developing full-stack MERN and AI-powered web applications.',
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'K. Ramakrishnan College of Engineering (KRCE)',
    period: '2022 – 2026',
    cgpa: '8.23',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Object Oriented Programming',
      'Database Management Systems',
    ],
  },
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    items: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Redis'],
  },
  {
    id: 'database',
    title: 'Database',
    items: ['MySQL', 'MongoDB', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['Git', 'GitHub', 'GitLab', 'Postman'],
  },
];

export const EXPERIENCES = [
  {
    company: 'Matrimony.com',
    role: 'Product Engineering Intern',
    period: 'Mar 2026 – Aug 2026 (6 Months)',
    location: 'Chennai',
    highlights: [
      'Worked on BharatMatrimony and Community-Based Services backends, resolving Redis TTL inconsistencies and application-level security vulnerabilities.',
      'Optimized Redis key logic, strengthened API security, and automated data migration using Node.js scripts.',
      'Improved AI-based image validation by refining duplicate detection logic, reducing false-positive account blocks by 60%.',
      'Resolved API data exposure and Redis TTL conflicts, improving cache efficiency and reducing stale entries by 80%.',
      'Collaborated with developers and mentors in a fast-paced product engineering environment using JavaScript, Node.js, React, and REST APIs.',
    ],
    tech: ['JavaScript', 'Node.js', 'React', 'REST APIs', 'Redis'],
  },
  {
    company: 'Infosys Springboard',
    role: 'AI Intern',
    period: 'Oct 2024 – Dec 2024 (2 Months)',
    location: 'Remote',
    highlights: [
      'Developed a handwritten digit classification system using the MNIST dataset containing 70,000 images.',
      'Built and tuned a LeNet-5 model in PyTorch and benchmarked it against MLP and CNN baselines.',
      'Normalized data with torchvision, trained all three models with the Adam optimizer (lr 0.001, cross-entropy loss, 20 epochs), and evaluated on accuracy, precision, recall, and F1-score.',
      'Achieved 99.06% accuracy with LeNet-5 versus 98.04% for MLP and 98.07% for CNN in 17 minutes of training time.',
    ],
    tech: ['Python', 'PyTorch', 'torchvision', 'Deep Learning', 'CNN'],
  },
];

export const PROJECTS = [
  {
    title: 'LearnMate – AI Learning Assistant',
    period: 'Sep 2026 – Nov 2026',
    description:
      'An AI-powered learning platform that simplifies study materials and supports exam preparation. Engineered a MERN stack application integrating Google Gemini and Grok, supporting PDF uploads up to 10 MB with AI summaries, document chat, flashcards, interactive quizzes, progress tracking, and JWT authentication. Reduced AI response time by 50% through Gemini–Grok automatic fallback.',
    tech: ['MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI', 'Grok', 'JWT'],
    image: '/img/works/01.jpg',
    github: 'https://github.com/Navdeep-04',
    demo: 'https://learn-mate.vercel.app/welcome',
  },
  {
    title: 'Donation & Charity Management Portal',
    period: 'Full-Stack Project',
    description:
      'A role-based full-stack management portal enabling seamless coordination between Donors, NGOs, and Admins. Features secure authentication, structured donation tracking, campaign management, and MySQL-backed relational data integrity.',
    tech: ['Angular', 'Node.js', 'TypeScript', 'Express', 'MySQL'],
    image: '/img/works/03.jpg',
    github: 'https://github.com/Navdeep-04',
    demo: null,
  },
  {
    title: 'MNIST Digit Recognition',
    period: 'AI / Deep Learning Project',
    description:
      'Handwritten digit recognition web application powered by a tuned LeNet-5 Convolutional Neural Network in PyTorch trained on 70,000 MNIST images (99.06% accuracy), paired with an interactive Streamlit interface for real-time predictions.',
    tech: ['Python', 'PyTorch', 'CNN', 'LeNet-5', 'Streamlit'],
    image: '/img/works/02.jpg',
    github: 'https://github.com/Navdeep-04',
    demo: null,
  },
];

export const ACHIEVEMENTS = [
  {
    title: '200+ DSA Problems Solved',
    subtitle: 'Consistent problem-solving across Data Structures & Algorithms on LeetCode (/Navdeep11).',
    badge: 'Problem Solving',
  },
  {
    title: 'Microsoft Azure AZ-900 Certified',
    subtitle: 'Microsoft Certified: Azure Fundamentals — cloud concepts, core services, security, and pricing.',
    badge: 'Microsoft',
  },
  {
    title: 'NPTEL Cloud Computing Certification',
    subtitle: 'Completed certified coursework in cloud architecture, virtualization, and distributed systems.',
    badge: 'NPTEL',
  },
  {
    title: 'Full Stack Development Training',
    subtitle: 'Completed comprehensive full-stack web development training certified by Wipro.',
    badge: 'Wipro',
  },
  {
    title: 'Data Science Certification',
    subtitle: 'Completed Data Science certification covering data analysis, Python, and ML foundations.',
    badge: 'IBM',
  },
  {
    title: 'Product Engineering & AI Internships',
    subtitle: '6-month Product Engineering internship at Matrimony.com & 2-month AI internship at Infosys Springboard.',
    badge: 'Experience',
  },
];
