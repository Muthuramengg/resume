export interface Skill {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  type: string;
  link: string;
  repo: string;
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  label: string;
  value: string;
}

export const PORTFOLIO_DATA = {
  name: 'Your Name',
  role: 'Senior Full Stack Developer',
  tagline: 'Building scalable applications with clean architecture & modern web technologies.',
  experienceYears: 8,
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',

  about: `Passionate full-stack developer with 8+ years of experience crafting high-performance, scalable web applications. I specialize in modern frontend architectures, real-time systems, and robust backend APIs — thriving at the intersection of clean code, performance optimization, and exceptional user experience. From building SCADA digital twins to leading frontend modernization initiatives, I transform complex engineering challenges into elegant, maintainable solutions.`,

  stats: [
    { label: 'Years Experience', value: '8+' },
    { label: 'Projects Delivered', value: '50+' },
    { label: 'Technologies', value: '20+' },
    { label: 'Team Members Led', value: '10+' },
  ] as Stat[],

  skills: [
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'GraphQL', 'REST API', 'Microservices', 'WebSockets'],
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'SQL', 'MongoDB', 'Redis'],
    },
    {
      category: 'DevOps & Tools',
      items: ['Docker', 'Git', 'CI/CD', 'AWS', 'Linux'],
    },
  ] as Skill[],

  experiences: [
    {
      role: 'Senior Full Stack Developer',
      company: 'Enterprise Tech Corp',
      period: '2022 \u2013 Present',
      description:
        'Led frontend architecture for a real-time industrial monitoring platform serving 500+ concurrent users. Designed scalable microservices backend and mentored a team of 5 engineers.',
      tech: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd',
      period: '2019 \u2013 2022',
      description:
        'Built and maintained multiple SaaS platforms. Implemented GraphQL APIs, real-time dashboards, and SCADA digital twin modules for industrial clients.',
      tech: ['React', 'GraphQL', 'Node.js', 'Docker', 'PostgreSQL'],
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Web Agency',
      period: '2016 \u2013 2019',
      description:
        'Developed responsive web applications and reusable component libraries. Optimized performance across high-traffic e-commerce platforms achieving 60% faster load times.',
      tech: ['JavaScript', 'React', 'CSS3', 'REST API'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: 'Real-Time Industrial Dashboard',
      description:
        'High-performance SCADA dashboard for monitoring IoT sensors with real-time WebSocket feeds, alerting, and historical analytics across industrial plants.',
      tech: ['React', 'TypeScript', 'WebSockets', 'Node.js', 'PostgreSQL'],
      type: 'Enterprise',
      link: '#',
      repo: '#',
    },
    {
      title: 'Microservices API Gateway',
      description:
        'Production-grade API gateway handling 10k+ requests/sec with rate limiting, JWT authentication, service discovery, and comprehensive observability.',
      tech: ['Node.js', 'Docker', 'PostgreSQL', 'Redis', 'REST API'],
      type: 'Backend',
      link: '#',
      repo: '#',
    },
    {
      title: 'Digital Twin Platform',
      description:
        'Industrial digital twin visualization combining 3D rendering with live telemetry data, enabling engineers to monitor and simulate equipment remotely.',
      tech: ['React', 'Three.js', 'GraphQL', 'WebSockets'],
      type: 'Full Stack',
      link: '#',
      repo: '#',
    },
    {
      title: 'Collaborative Task Manager',
      description:
        'Real-time project management tool with WebSocket-powered live updates, drag-and-drop kanban boards, team analytics, and role-based access control.',
      tech: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'MongoDB'],
      type: 'Full Stack',
      link: '#',
      repo: '#',
    },
    {
      title: 'Scalable E-Commerce Platform',
      description:
        'Multi-vendor e-commerce platform with microservices architecture, Stripe payment integration, real-time inventory management, and admin analytics.',
      tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'REST API'],
      type: 'Full Stack',
      link: '#',
      repo: '#',
    },
    {
      title: 'GraphQL Data Federation',
      description:
        'Federated GraphQL layer consolidating data from 8 microservices into a unified schema with optimized resolvers, caching, and real-time subscriptions.',
      tech: ['GraphQL', 'Node.js', 'Apollo', 'TypeScript', 'PostgreSQL'],
      type: 'Backend',
      link: '#',
      repo: '#',
    },
  ] as Project[],

  achievements: [
    {
      icon: '\uD83C\uDFC6',
      title: 'Hackathon Winner',
      description:
        'First place at a national developer hackathon \u2014 built a real-time emergency response coordination platform in 48 hours.',
    },
    {
      icon: '\uD83D\uDE80',
      title: 'Frontend Initiative Lead',
      description:
        'Spearheaded a company-wide frontend modernization migrating legacy apps to React, reducing load times by 60%.',
    },
    {
      icon: '\uD83D\uDCCA',
      title: 'Real-Time Dashboard Systems',
      description:
        'Architected monitoring dashboards handling thousands of concurrent WebSocket connections in production.',
    },
    {
      icon: '\uD83C\uDFED',
      title: 'SCADA Digital Twin',
      description:
        'Core contributor to a digital twin SCADA system bridging industrial IoT hardware with modern web interfaces.',
    },
    {
      icon: '\u26A1',
      title: 'Performance Champion',
      description:
        'Achieved 95+ Lighthouse scores across enterprise applications through code splitting and advanced optimization.',
    },
    {
      icon: '\uD83D\uDC65',
      title: 'Team Leadership',
      description:
        'Mentored and led cross-functional teams of 5\u201310 developers across multiple high-impact agile projects.',
    },
  ] as Achievement[],
};
