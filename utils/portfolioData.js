/**
 * Central portfolio content — single source of truth for SSR views.
 * Controllers inject this into EJS templates.
 */

const config = require('../config');

const portfolio = {
  meta: {
    title: 'Dushyant Vishwakarma | DevOps Engineer & Software Engineer',
    description:
      'Senior-focused portfolio of Dushyant Vishwakarma — Software Engineer with 4+ years experience transitioning into full-time DevOps. Linux, Docker, AWS, CI/CD, Node.js, Laravel.',
    keywords:
      'DevOps Engineer, Software Engineer, AWS, Docker, Linux, CI/CD, Node.js, Laravel, Portfolio',
    author: config.owner.name,
  },

  hero: {
    greeting: 'Hello,',
    name: 'Dushyant Vishwakarma',
    roles: ['DevOps Engineer', 'Software Engineer', 'Cloud Enthusiast'],
    typedStrings: [
      'DevOps Engineer',
      'Linux Enthusiast',
      'AWS Learner',
      'Docker Expert',
      'CI/CD Enthusiast',
      'Backend Engineer',
    ],
    intro:
      'Software Engineer with 4+ years of experience building and deploying Laravel, PHP, Node.js, and React applications. Currently transitioning into full-time DevOps — specializing in Linux, Docker, Jenkins, AWS, CI/CD, automation, monitoring, and infrastructure.',
  },

  stats: [
    { value: 4, suffix: '+', label: 'Years Experience' },
    { value: 20, suffix: '+', label: 'Projects' },
    { value: 100, suffix: '+', label: 'Features Delivered' },
    { value: 1, suffix: '', label: 'DevOps Focused', display: 'DevOps' },
  ],

  about: {
    summary: [
      'I am a Software Engineer with over 4 years of hands-on experience delivering production backends, REST APIs, and full-stack features. My stack spans Laravel, CodeIgniter, Node.js, and React.js.',
      'I am intentionally transitioning into a full-time DevOps role — strengthening Linux administration, Docker/container workflows, Jenkins & GitHub Actions pipelines, AWS services (EC2, S3, IAM, Secrets Manager), Nginx/Apache, SSL, monitoring, and infrastructure automation.',
      'I care about reliable deployments, clean automation, observable systems, and bridging the gap between development and operations.',
    ],
    highlights: [
      '4+ years software engineering',
      'Backend & REST APIs',
      'Laravel / CodeIgniter / Node.js',
      'React.js frontends',
      'Linux & server admin',
      'Docker & Compose',
      'AWS cloud foundations',
      'CI/CD & automation',
      'Problem solving',
      'Infrastructure mindset',
    ],
  },

  skills: [
    {
      category: 'Backend',
      icon: 'fa-server',
      items: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js', 'Express', 'Python'],
    },
    {
      category: 'Frontend',
      icon: 'fa-laptop-code',
      items: ['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    },
    {
      category: 'Databases',
      icon: 'fa-database',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      category: 'DevOps',
      icon: 'fa-gears',
      items: [
        'Linux',
        'Ubuntu',
        'Docker',
        'Docker Compose',
        'Jenkins',
        'Git',
        'GitHub Actions',
        'AWS EC2',
        'AWS S3',
        'AWS IAM',
        'AWS Secrets Manager',
        'Nginx',
        'Apache',
        'SSL',
        'CI/CD',
        'Monitoring',
        'Networking',
        'SSH',
        'Systemd',
        'Cron',
      ],
    },
    {
      category: 'Cloud',
      icon: 'fa-cloud',
      items: ['AWS', 'DigitalOcean', 'Deployment'],
    },
    {
      category: 'Other',
      icon: 'fa-puzzle-piece',
      items: [
        'REST APIs',
        'OpenAI API',
        'Microservices',
        'MVC',
        'Authentication',
        'Webhooks',
      ],
    },
  ],

  projects: [
    {
      slug: 'ai-product-generator',
      title: 'AI Product Generator',
      image: '/images/projects/ai-product.svg',
      stack: ['Node.js', 'OpenAI API', 'Express', 'MongoDB'],
      short:
        'AI-powered product content generator that creates descriptions, titles, and marketing copy from prompts.',
      overview:
        'Built an AI-assisted product generation platform that turns structured prompts into ready-to-use product assets for e-commerce teams.',
      challenges: [
        'Rate limiting and cost control for OpenAI API usage',
        'Prompt engineering for consistent, on-brand output',
        'Handling async generation and retries gracefully',
      ],
      features: [
        'Prompt templates for multiple product categories',
        'REST API for integrating with other systems',
        'History and regeneration of generated assets',
      ],
      technologies: ['Node.js', 'Express', 'OpenAI API', 'MongoDB', 'REST'],
      role: 'Backend Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'visitor-management-system',
      title: 'Visitor Management System',
      image: '/images/projects/visitor.svg',
      stack: ['Laravel', 'MySQL', 'Bootstrap', 'REST'],
      short:
        'Digital visitor check-in platform with host notifications, badges, and admin reporting.',
      overview:
        'End-to-end visitor management for offices — check-in, host alerts, badge printing workflows, and audit-friendly logs.',
      challenges: [
        'Real-time host notification reliability',
        'Role-based access for reception vs admin',
        'Smooth check-in UX under peak lobby traffic',
      ],
      features: [
        'Visitor pre-registration and walk-in flows',
        'Host email/SMS style notifications',
        'Reports and visitor history',
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
      role: 'Full Stack Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'returns-management-platform',
      title: 'Returns Management Platform',
      image: '/images/projects/returns.svg',
      stack: ['Laravel', 'MySQL', 'REST APIs', 'Linux'],
      short:
        'Returns and reverse-logistics platform for tracking RMA status, approvals, and warehouse handoff.',
      overview:
        'Platform to streamline product returns — request intake, approval workflows, status tracking, and warehouse coordination.',
      challenges: [
        'Complex multi-status return lifecycle',
        'Integrating warehouse and logistics signals',
        'Keeping SLA visibility for ops teams',
      ],
      features: [
        'RMA creation and approval chains',
        'Status timeline for customers and ops',
        'Exportable operational reports',
      ],
      technologies: ['Laravel', 'MySQL', 'REST APIs', 'Nginx'],
      role: 'Backend Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'crm-platform',
      title: 'CRM Platform',
      image: '/images/projects/crm.svg',
      stack: ['Laravel', 'MySQL', 'React', 'REST'],
      short:
        'Customer relationship platform with leads, pipelines, activity tracking, and team workflows.',
      overview:
        'CRM focused on sales pipeline visibility — lead capture, stage movement, reminders, and team collaboration.',
      challenges: [
        'Flexible pipeline stages per team',
        'Performance with high lead volumes',
        'Activity feed consistency across roles',
      ],
      features: [
        'Lead & opportunity management',
        'Pipeline board views',
        'Activity logging and reminders',
      ],
      technologies: ['Laravel', 'React', 'MySQL', 'REST APIs'],
      role: 'Full Stack Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'school-erp',
      title: 'School ERP',
      image: '/images/projects/school.svg',
      stack: ['CodeIgniter', 'MySQL', 'PHP', 'Bootstrap'],
      short:
        'School ERP covering admissions, attendance, fees, and academic administration modules.',
      overview:
        'Modular school ERP for administration — students, fees, attendance, exams, and parent-facing communication hooks.',
      challenges: [
        'Multi-role access (admin, teacher, parent)',
        'Fee structures and payment tracking',
        'Keeping modules loosely coupled',
      ],
      features: [
        'Admissions & student profiles',
        'Attendance and fee modules',
        'Admin dashboards and reports',
      ],
      technologies: ['CodeIgniter', 'PHP', 'MySQL', 'Bootstrap'],
      role: 'Software Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'hotel-booking-platform',
      title: 'Hotel Booking Platform',
      image: '/images/projects/hotel.svg',
      stack: ['Node.js', 'Express', 'MongoDB', 'React'],
      short:
        'Hotel booking system with room inventory, reservation flows, and admin management.',
      overview:
        'Booking platform for rooms and availability — search, reserve, manage inventory, and handle cancel/modify flows.',
      challenges: [
        'Concurrency-safe inventory holds',
        'Date-range availability queries',
        'Clean admin tooling for property ops',
      ],
      features: [
        'Room search & booking',
        'Admin inventory management',
        'Reservation status tracking',
      ],
      technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
      role: 'Full Stack Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'rest-api-projects',
      title: 'REST API Projects',
      image: '/images/projects/api.svg',
      stack: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
      short:
        'Collection of production-style REST APIs with auth, validation, and clean MVC structure.',
      overview:
        'Designed and shipped multiple REST APIs with authentication, input validation, versioning patterns, and clear controller/service separation.',
      challenges: [
        'Consistent error envelopes and status codes',
        'Secure auth (JWT / session patterns)',
        'Reusable middleware and validators',
      ],
      features: [
        'JWT authentication',
        'Express Validator pipelines',
        'Structured logging-ready responses',
      ],
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'MVC'],
      role: 'Backend Engineer',
      github: config.social.github,
      demo: '#',
    },
    {
      slug: 'portfolio-website',
      title: 'Portfolio Website',
      image: '/images/projects/portfolio.svg',
      stack: ['Node.js', 'Express', 'EJS', 'Bootstrap'],
      short:
        'This SSR portfolio — Express + EJS, dark glass UI, DevOps-forward animations and content.',
      overview:
        'Server-rendered personal portfolio built with Express.js and EJS templates, showcasing software + DevOps transition narrative with premium UI.',
      challenges: [
        'SSR-first architecture without SPA frameworks',
        'Premium motion without heavy frontend frameworks',
        'Production hardening (Helmet, rate limits, compression)',
      ],
      features: [
        'MVC Express architecture',
        'AOS + Particles + Typed.js',
        'Contact form validation',
      ],
      technologies: ['Node.js', 'Express', 'EJS', 'Bootstrap 5', 'Vanilla JS'],
      role: 'Full Stack / DevOps leaning',
      github: config.social.github,
      demo: '/',
    },
  ],

  experience: [
    {
      company: 'Software Product Company',
      position: 'Software Engineer',
      duration: '2022 — Present',
      achievements: [
        'Delivered backend features and REST APIs across Laravel and Node.js services',
        'Deployed and maintained applications on Linux servers with Nginx/Apache',
        'Introduced Docker-based local and staging workflows for faster onboarding',
        'Collaborated on CI/CD improvements and release automation with Jenkins / GitHub Actions',
        'Owned integrations for monitoring-friendly logging and operational readiness',
      ],
      tech: ['Laravel', 'Node.js', 'MySQL', 'Docker', 'AWS', 'Linux', 'Jenkins'],
    },
    {
      company: 'Product & Services Firm',
      position: 'Junior Software Engineer',
      duration: '2021 — 2022',
      achievements: [
        'Built modules in PHP (Laravel / CodeIgniter) for business applications',
        'Implemented authentication, CRUD domains, and reporting features',
        'Worked with MySQL schema design and query performance basics',
        'Supported production releases and hotfixes on Linux environments',
      ],
      tech: ['PHP', 'Laravel', 'CodeIgniter', 'MySQL', 'Bootstrap', 'Linux'],
    },
    {
      company: 'Freelance / Side Projects',
      position: 'Backend & Full Stack Engineer',
      duration: '2020 — 2021',
      achievements: [
        'Shipped small CRM, ERP, and booking-style applications for clients',
        'Learned end-to-end delivery: code → deploy → iterate',
        'Grew interest in infrastructure, containers, and cloud operations',
      ],
      tech: ['PHP', 'Node.js', 'React', 'MySQL', 'Git'],
    },
  ],

  services: [
    {
      title: 'DevOps Engineering',
      icon: 'fa-solid fa-gears',
      description:
        'Automation mindset, Linux fluency, and reliable delivery pipelines for modern software teams.',
    },
    {
      title: 'Cloud Deployment',
      icon: 'fa-solid fa-cloud',
      description:
        'Deploy applications on AWS and DigitalOcean with secure access, SSL, and sensible architecture.',
    },
    {
      title: 'Docker Containerization',
      icon: 'fa-brands fa-docker',
      description:
        'Containerize apps with Docker & Compose for consistent environments from laptop to server.',
    },
    {
      title: 'CI/CD Pipeline Setup',
      icon: 'fa-solid fa-rocket',
      description:
        'Jenkins and GitHub Actions pipelines for build, test, and deploy with confidence.',
    },
    {
      title: 'Linux Server Administration',
      icon: 'fa-solid fa-terminal',
      description:
        'Ubuntu servers, SSH hardening basics, systemd, cron, Nginx/Apache, and operational hygiene.',
    },
    {
      title: 'Backend Development',
      icon: 'fa-solid fa-code',
      description:
        'Production backends with Laravel, Node.js, Express — MVC, auth, and scalable APIs.',
    },
    {
      title: 'REST API Development',
      icon: 'fa-solid fa-plug',
      description:
        'Clean REST contracts, validation, error handling, and integration-ready endpoints.',
    },
    {
      title: 'Server Optimization',
      icon: 'fa-solid fa-gauge-high',
      description:
        'Tune web servers, caching, process managers, and resource usage for better performance.',
    },
  ],

  certifications: [
    {
      title: 'AWS Cloud Practitioner — In Progress',
      issuer: 'Amazon Web Services',
      year: '2026',
      icon: 'fa-brands fa-aws',
    },
    {
      title: 'Docker & Container Essentials',
      issuer: 'Self-paced / Practice Labs',
      year: '2025',
      icon: 'fa-brands fa-docker',
    },
    {
      title: 'Linux Administration Fundamentals',
      issuer: 'Self-paced / Hands-on Labs',
      year: '2025',
      icon: 'fa-brands fa-linux',
    },
    {
      title: 'CI/CD with Jenkins & GitHub Actions',
      issuer: 'Project-based Learning',
      year: '2025',
      icon: 'fa-solid fa-infinity',
    },
  ],

  tools: [
    { name: 'Linux', icon: 'fa-brands fa-linux' },
    { name: 'Ubuntu', icon: 'fa-brands fa-ubuntu' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
    { name: 'AWS', icon: 'fa-brands fa-aws' },
    { name: 'GitHub', icon: 'fa-brands fa-github' },
    { name: 'Git', icon: 'fa-brands fa-git-alt' },
    { name: 'GitLab', icon: 'fa-brands fa-gitlab' },
    { name: 'Jenkins', icon: 'fa-solid fa-gears' },
    { name: 'VS Code', icon: 'fa-solid fa-code' },
    { name: 'Postman', icon: 'fa-solid fa-paper-plane' },
    { name: 'MySQL', icon: 'fa-solid fa-database' },
    { name: 'MongoDB', icon: 'fa-solid fa-leaf' },
    { name: 'Redis', icon: 'fa-solid fa-bolt' },
    { name: 'Nginx', icon: 'fa-solid fa-server' },
    { name: 'Apache', icon: 'fa-solid fa-globe' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'Laravel', icon: 'fa-brands fa-laravel' },
  ],

  blogs: [
    {
      title: 'Essential Linux Tips for Developers Moving to DevOps',
      category: 'Linux',
      excerpt:
        'Practical shell, permissions, systemd, and networking habits that speed up day-to-day ops work.',
      date: 'Jun 2026',
      readTime: '6 min',
    },
    {
      title: 'Docker Compose Patterns for Laravel & Node Apps',
      category: 'Docker',
      excerpt:
        'Structure Compose files for app, database, Redis, and Nginx with sane volumes and networks.',
      date: 'May 2026',
      readTime: '8 min',
    },
    {
      title: 'AWS EC2 + S3 Deployment Checklist',
      category: 'AWS',
      excerpt:
        'A practical checklist covering IAM least privilege, S3, Secrets Manager, and SSL termination.',
      date: 'Apr 2026',
      readTime: '7 min',
    },
    {
      title: 'From Developer to DevOps: A Transition Roadmap',
      category: 'DevOps',
      excerpt:
        'How to leverage backend experience into Linux, containers, CI/CD, and cloud operations.',
      date: 'Mar 2026',
      readTime: '5 min',
    },
    {
      title: 'Express.js Production Hardening Basics',
      category: 'Node.js',
      excerpt:
        'Helmet, rate limits, compression, structured errors, and process management with PM2.',
      date: 'Feb 2026',
      readTime: '6 min',
    },
  ],

  floatingIcons: [
    { name: 'Docker', icon: 'fa-brands fa-docker', delay: 0 },
    { name: 'Linux', icon: 'fa-brands fa-linux', delay: 0.4 },
    { name: 'AWS', icon: 'fa-brands fa-aws', delay: 0.8 },
    { name: 'Git', icon: 'fa-brands fa-git-alt', delay: 1.2 },
    { name: 'Jenkins', icon: 'fa-solid fa-gears', delay: 1.6 },
    { name: 'Node.js', icon: 'fa-brands fa-node-js', delay: 2.0 },
    { name: 'Laravel', icon: 'fa-brands fa-laravel', delay: 2.4 },
    { name: 'React', icon: 'fa-brands fa-react', delay: 2.8 },
    { name: 'Ubuntu', icon: 'fa-brands fa-ubuntu', delay: 3.2 },
    { name: 'Nginx', icon: 'fa-solid fa-server', delay: 3.6 },
    { name: 'GitHub', icon: 'fa-brands fa-github', delay: 4.0 },
    { name: 'Terminal', icon: 'fa-solid fa-terminal', delay: 4.4 },
  ],

  nav: [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Services', href: '/#services' },
    { label: 'Resume', href: '/#resume' },
    { label: 'Contact', href: '/#contact' },
  ],

  terminalCommands: [
    { cmd: 'whoami', out: 'dushyant — devops engineer in training' },
    { cmd: 'uptime', out: '4+ years shipping software · focusing on Linux & cloud' },
    { cmd: 'docker ps', out: 'portfolio-web   Up 2 weeks   0.0.0.0:3000->3000/tcp' },
    { cmd: 'kubectl get pods', out: 'NAME READY STATUS\napi-7f8c Up Running\nworker-2d1a Up Running' },
    { cmd: 'aws s3 ls', out: 's3://deployments/\ns3://artifacts/' },
    { cmd: 'systemctl status nginx', out: '● nginx.service — Active: active (running)' },
  ],
};

module.exports = portfolio;
