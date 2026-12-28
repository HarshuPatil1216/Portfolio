/**
 * Centralized portfolio configuration & content.
 *
 * How to update configurable placeholders:
 * - Resume: Place your PDF at `public/Harshavardhan_Patil_Resume.pdf` (or update `resume.path`).
 * - Projects: Add real `githubUrl` or `demoUrl` values as repositories/deployments go live.
 */

export const portfolioData = {
  profile: {
    initials: 'HP',
    shortName: 'Harshavardhan Patil',
    fullName: 'Harshavardhan Sadanand Patil',
    photo: '/images/profile.jpg',
    photoAlt: 'Portrait of Harshavardhan Patil',
    title:
      'AI & ML Engineering Student | Aspiring AI Engineer | Java Developer | Full Stack Developer',
    roleTags: ['AI & ML', 'Computer Vision', 'Java · Spring Boot', 'Android · SQL'],
    availabilityText: 'Open to opportunities & collaborations',
    location: 'Kolhapur, Maharashtra, India',
    college: "KIT's College of Engineering, Kolhapur",
    degree: 'B.Tech CSE – AI & ML (2024–2028) · CGPA: 8.70',
    email: 'harshvardhanspatil003@gmail.com',
    links: {
      github: 'https://github.com/HarshuPatil1216',
      linkedin: 'https://www.linkedin.com/in/harshavardhan-patil-41846532a/',
    },
    hero: {
      greeting: "Hi, I'm Harshavardhan Patil",
      headline: 'Building Intelligent Solutions with AI & Technology.',
      supportingText:
        'AI & ML Engineering Student passionate about Artificial Intelligence, Computer Vision, Java Development, and building real-world applications.',
    },
    intro:
      'I am a passionate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building practical solutions using AI, Computer Vision, Java, and Full Stack technologies. I am continuously learning, experimenting with new technologies, and developing projects that solve real-world problems.',
  },

  resume: {
    path: '/Harshavardhan_Patil_Resume.pdf',
    fileName: 'Harshavardhan_Patil_Resume.pdf',
    expectedLocation: 'public/Harshavardhan_Patil_Resume.pdf',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      "I am a third-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at KIT's College of Engineering, Kolhapur (2024–2028, CGPA: 8.70).",
      'I have a strong interest in AI, Machine Learning, Computer Vision, and backend development with Java and Spring Boot. I enjoy transforming ideas into practical applications and exploring technologies that can solve real-world problems.',
      'Through academic projects, hackathons, and hands-on development, I continuously work on improving my technical and problem-solving skills.',
    ],
    focusAreas: [
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        description:
          'Exploring machine learning workflows, generative AI applications, and intelligent decision-support systems.',
        icon: 'BrainCircuit',
      },
      {
        id: 'computer-vision',
        title: 'Computer Vision',
        description:
          'Building interactive visual perception applications using OpenCV, MediaPipe, and real-time landmark tracking.',
        icon: 'ScanEye',
      },
      {
        id: 'full-stack',
        title: 'Full Stack Development',
        description:
          'Designing end-to-end web and backend applications with React, Java Spring Boot, REST APIs, and PostgreSQL.',
        icon: 'Layers',
      },
      {
        id: 'problem-solving',
        title: 'Problem Solving',
        description:
          'Translating real-world civic, business, and campus challenges into structured software prototypes and hackathons.',
        icon: 'Lightbulb',
      },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      description: 'Core languages for problem solving, backends, data, and web.',
      icon: 'Code2',
      skills: ['Java', 'Python', 'C', 'SQL', 'JavaScript'],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      description: 'Applied ML modeling, feature engineering, and computer vision.',
      icon: 'Sparkles',
      skills: [
        'Machine Learning',
        'OpenCV',
        'MediaPipe',
        'Scikit-learn',
        'Random Forest',
        'NumPy',
        'Pandas',
      ],
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      description: 'Structured server-side services and RESTful API development.',
      icon: 'Server',
      skills: ['Spring Boot', 'REST APIs'],
    },
    {
      id: 'web-mobile',
      title: 'Web & Android Development',
      description: 'Frontend fundamentals and native Android application development.',
      icon: 'MonitorSmartphone',
      skills: ['HTML', 'CSS', 'Android Development'],
    },
    {
      id: 'database',
      title: 'Database',
      description: 'Relational database schema design and persistent storage.',
      icon: 'Database',
      skills: ['MySQL'],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      description: 'Version control, API testing, IDEs, and ML evaluation apps.',
      icon: 'Wrench',
      skills: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA', 'Android Studio', 'VS Code', 'Streamlit'],
    },
  ],

  projectCategories: [
    { id: 'all', label: 'All Projects' },
    { id: 'ai-cv', label: 'AI & Computer Vision' },
    { id: 'full-stack', label: 'Full Stack' },
    { id: 'systems', label: 'Android & Systems' },
    { id: 'concepts', label: 'Smart City Concepts' },
  ],

  projects: [
    {
      id: 'smarthand',
      name: 'SmartHand',
      fullTitle: 'SmartHand — AI-Powered Virtual Mouse',
      shortDescription:
        'A webcam-based virtual mouse using hand gestures for cursor movement, clicking, scrolling, and pause, paired with facial expression recognition and a Streamlit evaluation dashboard.',
      category: 'ai-cv',
      categoryLabel: 'AI & Computer Vision',
      status: 'Completed',
      featured: true,
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'Streamlit', 'ONNX'],
      features: [
        'Webcam-based virtual mouse for cursor movement, clicking, scrolling, and pause',
        'Random Forest classifier trained on 21 hand landmarks and 63 normalized features',
        '86.98% accuracy on a held-out test set of 361 samples',
        'Facial expression recognition using YuNet and an ONNX model',
        'Streamlit dashboard for model evaluation and visualization',
      ],
      highlight:
        'Random Forest model achieving 86.98% held-out test accuracy on 361 samples using 21 hand landmarks and 63 normalized features.',
      githubUrl: 'https://github.com/HarshuPatil1216/SmartHand',
      demoUrl: '',
      artwork: 'smarthand',
    },
    {
      id: 'creditlens',
      name: 'CreditLens',
      fullTitle: 'CreditLens — Fair and Explainable Creditworthiness Assessment',
      shortDescription:
        'A credit-assessment prototype built for individuals and small businesses, including borrowers with limited or incomplete financial records.',
      category: 'ai-cv',
      categoryLabel: 'Explainable AI · Hackathon',
      status: 'Hackathon Project',
      featured: false,
      technologies: ['Financial Inclusion', 'Credit Risk Assessment', 'Explainable AI'],
      features: [
        'ULAS Score communicating creditworthiness from repayment capacity and financial risk factors',
        'Insights across income stability, cash flow, obligations, repayment history, debt burden, and completeness',
        'Explainability distinguishing missing financial history from inability to repay',
        'Highlights assessment uncertainties for transparent review',
      ],
      highlight:
        'Financial inclusion and explainability powered by the ULAS Score and transparent risk factors.',
      githubUrl: 'https://github.com/aditya341134/srujana_creditlens',
      demoUrl: '',
      artwork: 'creditlens',
    },
    {
      id: 'saferide',
      name: 'SafeRide',
      fullTitle: 'SafeRide — Smart School and College Bus Safety System',
      shortDescription:
        'An Android-based transportation safety system designed for students, parents, drivers, and institutions with backend APIs and parent notifications.',
      category: 'full-stack',
      categoryLabel: 'Android & Backend',
      status: 'In Development',
      featured: false,
      technologies: ['Java', 'Spring Boot', 'MySQL', 'Android', 'REST APIs'],
      features: [
        'REST APIs using Java and Spring Boot to manage users, buses, students, drivers, and journeys',
        'MySQL database integration for transportation safety workflows',
        'Designed for live tracking, student check-in/check-out, and parent notifications',
      ],
      highlight: 'Transportation safety, live tracking, check-in/check-out, and parent notifications.',
      githubUrl: 'https://github.com/HarshuPatil1216/SafeRide',
      demoUrl: '',
      artwork: 'saferide',
    },
    {
      id: 'civicconnect',
      name: 'CivicConnect',
      fullTitle: 'CivicConnect — Digital Civic Issue Reporting',
      shortDescription:
        'A civic issue reporting application designed to help citizens report local problems.',
      category: 'systems',
      categoryLabel: 'Android & Backend',
      status: 'Application Project',
      featured: false,
      technologies: ['Android', 'Java', 'Spring Boot'],
      features: [
        'Digital civic complaint reporting',
        'Spring Boot backend integration',
        'Structured citizen-to-authority submission flow',
      ],
      highlight: 'Digital civic complaint reporting and backend integration.',
      githubUrl: '',
      demoUrl: '',
      artwork: 'civicconnect',
    },
    {
      id: 'hotel-maitri',
      name: 'Hotel Maitri',
      fullTitle: 'Hotel Maitri — Restaurant Management & Digital Ordering',
      shortDescription:
        'A restaurant management and digital ordering platform.',
      category: 'full-stack',
      categoryLabel: 'Full Stack Platform',
      status: 'Project Prototype',
      featured: false,
      technologies: ['React', 'Spring Boot', 'PostgreSQL', 'WebSocket'],
      features: [
        'Digital menu ordering experience',
        'Kitchen order management queue',
        'Real-time updates via WebSocket',
        'Persistent PostgreSQL restaurant workflows',
      ],
      highlight:
        'Digital menu ordering, kitchen order management, and restaurant workflows.',
      githubUrl: '',
      demoUrl: '',
      artwork: 'hotel-maitri',
    },
    {
      id: 'rose-suppliers',
      name: 'Rose Suppliers',
      fullTitle: 'Rose Suppliers — Business & Financial Records Dashboard',
      shortDescription:
        'A business management application for managing rose suppliers, shops, daily quantities, rates, purchases, and financial records.',
      category: 'full-stack',
      categoryLabel: 'Full Stack Application',
      status: 'Project Prototype',
      featured: false,
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
      features: [
        'Supplier and shop directory management',
        'Daily quantity, rate, and purchase tracking',
        'Financial records and dashboard workflows',
      ],
      highlight: 'Business records and financial dashboard workflows.',
      githubUrl: '',
      demoUrl: '',
      artwork: 'rose-suppliers',
    },
    {
      id: 'nagar-drishti',
      name: 'Nagar Drishti',
      fullTitle: 'Nagar Drishti — AI-Based Smart City Issue Concept',
      shortDescription:
        'An AI-based smart city concept focused on identifying civic issues such as garbage accumulation, damaged roads, and drainage problems.',
      category: 'concepts',
      categoryLabel: 'AI Concept',
      status: 'Concept Proposal',
      featured: false,
      technologies: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
      features: [
        'Automated identification concept for garbage accumulation',
        'Road damage and drainage issue categorization',
        'Reporting-gap analysis across urban areas',
      ],
      highlight: 'Smart civic issue identification and reporting-gap analysis.',
      githubUrl: '',
      demoUrl: '',
      artwork: 'nagar-drishti',
    },
  ],

  experience: [
    {
      id: 'prodigy-internship',
      type: 'internship',
      typeLabel: 'Internship',
      programTitle: 'Full-Stack Web Development Internship',
      organization: 'Prodigy InfoTech',
      website: 'https://www.prodigyinfotech.dev',
      websiteLabel: 'www.prodigyinfotech.dev',
      duration: '15 July 2026 – 15 August 2026',
      durationNote: '1-month internship',
      issuedOn: '29 August 2026',
      credentialLabel: 'CIN',
      credentialId: 'PIT/JUL26/10022',
      certificateHeading: 'Certificate of Completion',
      summary:
        'Completed a 1-month internship in Full-Stack Web Development with outstanding remarks at Prodigy InfoTech.',
      certificateImage: '/certificates/prodigy-fullstack-internship.webp.png',
      certificateAlt:
        'Prodigy InfoTech Certificate of Completion for Harshavardhan Sadanand Patil — Full-Stack Web Development Internship (15 July 2026 to 15 August 2026)',
      imageWidth: 998,
      imageHeight: 703,
    },
    {
      id: 'jyesta-training',
      type: 'training',
      typeLabel: 'Training',
      programTitle: 'Artificial Intelligence Training',
      organization: 'Jyesta Corporate Entity',
      website: 'https://www.jyesta.com',
      websiteLabel: 'www.jyesta.com',
      duration: '12 July 2025 – 12 August 2025',
      durationNote: '1-month training program',
      issuedOn: '16 August 2025',
      credentialLabel: 'Certificate ID',
      credentialId: 'JC-20250816-SRTN8M5H',
      certificateHeading: 'Certificate of Training',
      summary:
        'Completed training in Artificial Intelligence combining theoretical learning and practical sessions focused on in-depth knowledge and hands-on skills.',
      certificateImage: '/certificates/jyesta-ai-training.webp.png',
      certificateAlt:
        'Jyesta Corporate Entity Certificate of Training for Harshavardhan Patil — Artificial Intelligence (12 July 2025 to 12 August 2025)',
      imageWidth: 1102,
      imageHeight: 786,
    },
  ],

  achievements: [
    {
      id: 'srujana-hackathon',
      title: 'Srujana Hackathon',
      role: 'Finalist',
      period: 'Devanahalli, Bengaluru',
      organization: 'Srujana Hackathon',
      description:
        'Finalist at Srujana Hackathon, Devanahalli, Bengaluru — building CreditLens for fair and explainable creditworthiness assessment.',
      type: 'Recognition',
    },
    {
      id: 'aptitude-competition',
      title: 'Aptitude Competition',
      role: 'Runner-up',
      period: 'KITCOEK',
      organization: "KIT's College of Engineering, Kolhapur",
      description:
        "Runner-up in an Aptitude Competition organized by KIT's College of Engineering, Kolhapur.",
      type: 'Recognition',
    },
    {
      id: 'sih-2024',
      title: 'Smart India Hackathon (SIH) 2024',
      role: 'Volunteer',
      period: '2024',
      organization: 'Smart India Hackathon',
      description:
        'Contributed as a volunteer supporting event coordination and smooth execution during Smart India Hackathon 2024.',
      type: 'Hackathon',
    },
    {
      id: 'matrix-club',
      title: 'Matrix Club, KITCOEK',
      role: 'Social Media Team Member',
      period: '2025 – Present',
      organization: "KIT's College of Engineering, Kolhapur",
      description:
        'Supporting community engagement, digital outreach, and student club initiatives as a member of the social media team.',
      type: 'Leadership & Club',
    },
    {
      id: 'www-club',
      title: 'WWW Club — Abhigyan Event 2025',
      role: 'Manager',
      period: '2025',
      organization: 'WWW Club',
      description:
        'Managed planning, team coordination, and event operations for Abhigyan Event 2025.',
      type: 'Event Management',
    },
  ],

  education: {
    degree: 'B.Tech CSE – AI & ML',
    specialization: 'Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    institution: "KIT's College of Engineering, Kolhapur",
    location: 'Kolhapur, Maharashtra, India',
    period: '2024–2028',
    cgpa: '8.70',
    status: 'Third Year Engineering Student',
    focusTopics: [
      'Artificial Intelligence',
      'Machine Learning',
      'Computer Vision',
      'Java & Spring Boot',
      'REST APIs & MySQL',
      'Android Development',
    ],
  },

  contact: {
    heading: "Let's Build Something Amazing Together",
    supportingText:
      'Have an opportunity, project idea, or collaboration in mind? Feel free to connect with me.',
  },
};
