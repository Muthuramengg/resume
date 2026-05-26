/**
 * Portfolio setup script
 * Run: node setup-portfolio.js
 * Then: yarn install && yarn build
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

function write(relPath, content) {
  const abs = path.join(root, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
  console.log('  created:', relPath);
}

console.log('\nCreating portfolio files...\n');

// ─── src/data/portfolio.ts ───────────────────────────────────────────────────
write('src/data/portfolio.ts', `export interface Skill {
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

  about: \`Passionate full-stack developer with 8+ years of experience crafting high-performance, scalable web applications. I specialize in modern frontend architectures, real-time systems, and robust backend APIs — thriving at the intersection of clean code, performance optimization, and exceptional user experience. From building SCADA digital twins to leading frontend modernization initiatives, I transform complex engineering challenges into elegant, maintainable solutions.\`,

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
      period: '2022 \\u2013 Present',
      description:
        'Led frontend architecture for a real-time industrial monitoring platform serving 500+ concurrent users. Designed scalable microservices backend and mentored a team of 5 engineers.',
      tech: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd',
      period: '2019 \\u2013 2022',
      description:
        'Built and maintained multiple SaaS platforms. Implemented GraphQL APIs, real-time dashboards, and SCADA digital twin modules for industrial clients.',
      tech: ['React', 'GraphQL', 'Node.js', 'Docker', 'PostgreSQL'],
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Web Agency',
      period: '2016 \\u2013 2019',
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
      icon: '\\uD83C\\uDFC6',
      title: 'Hackathon Winner',
      description:
        'First place at a national developer hackathon \\u2014 built a real-time emergency response coordination platform in 48 hours.',
    },
    {
      icon: '\\uD83D\\uDE80',
      title: 'Frontend Initiative Lead',
      description:
        'Spearheaded a company-wide frontend modernization migrating legacy apps to React, reducing load times by 60%.',
    },
    {
      icon: '\\uD83D\\uDCCA',
      title: 'Real-Time Dashboard Systems',
      description:
        'Architected monitoring dashboards handling thousands of concurrent WebSocket connections in production.',
    },
    {
      icon: '\\uD83C\\uDFED',
      title: 'SCADA Digital Twin',
      description:
        'Core contributor to a digital twin SCADA system bridging industrial IoT hardware with modern web interfaces.',
    },
    {
      icon: '\\u26A1',
      title: 'Performance Champion',
      description:
        'Achieved 95+ Lighthouse scores across enterprise applications through code splitting and advanced optimization.',
    },
    {
      icon: '\\uD83D\\uDC65',
      title: 'Team Leadership',
      description:
        'Mentored and led cross-functional teams of 5\\u201310 developers across multiple high-impact agile projects.',
    },
  ] as Achievement[],
};
`);

// ─── src/router/index.tsx ─────────────────────────────────────────────────────
write('src/router/index.tsx', `import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';

const Portfolio = lazy(() => import('../pages/Portfolio'));
const GamesHub = lazy(() => import('../pages/Games'));

const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: '#07070e',
    color: '#7c6fff',
    fontSize: '1.2rem',
  }}>
    Loading...
  </div>
);

const withSuspense = (Component: ComponentType) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(Portfolio),
  },
  {
    path: '/games/*',
    element: withSuspense(GamesHub),
  },
]);
`);

// ─── src/components/ui/SectionTitle.tsx ──────────────────────────────────────
write('src/components/ui/SectionTitle.tsx', `import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
}

export default function SectionTitle({ subtitle, title, description }: SectionTitleProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.subtitle}>{subtitle}</span>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
`);

write('src/components/ui/SectionTitle.module.css', `.wrapper {
  text-align: center;
  margin-bottom: 4rem;
}

.subtitle {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.75rem;
}

.title {
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
  margin-bottom: 1rem;
}

.description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;
}
`);

// ─── Navbar ───────────────────────────────────────────────────────────────────
write('src/components/Navbar/Navbar.tsx', `import { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className={\`\${styles.navbar} \${scrolled ? styles.scrolled : ''}\`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo} onClick={e => handleNavClick(e, '#hero')}>
          <span className={styles.logoAccent}>&lt;</span>
          {PORTFOLIO_DATA.name.split(' ')[0]}
          <span className={styles.logoAccent}>/&gt;</span>
        </a>

        <nav className={styles.nav}>
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={\`\${styles.navLink} \${activeSection === link.href.slice(1) ? styles.active : ''}\`}
              onClick={e => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className={styles.ctaBtn} onClick={e => handleNavClick(e, '#contact')}>
            Hire Me
          </a>
        </nav>

        <button
          className={\`\${styles.hamburger} \${menuOpen ? styles.hamburgerOpen : ''}\`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={\`\${styles.mobileMenu} \${menuOpen ? styles.mobileMenuOpen : ''}\`}>
        {NAV_LINKS.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={styles.mobileLink}
            onClick={e => handleNavClick(e, link.href)}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className={styles.mobileCta} onClick={e => handleNavClick(e, '#contact')}>
          Hire Me
        </a>
      </div>
    </header>
  );
}
`);

write('src/components/Navbar/Navbar.module.css', `.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.2rem 0;
  transition: var(--transition);
}

.navbar.scrolled {
  background: rgba(7, 7, 14, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-glass);
  padding: 0.8rem 0;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  letter-spacing: -0.02em;
  transition: var(--transition);
}

.logo:hover {
  color: var(--text-primary);
  opacity: 0.8;
}

.logoAccent {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.navLink {
  padding: 0.5rem 0.85rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: 8px;
  transition: var(--transition);
  position: relative;
}

.navLink:hover,
.navLink.active {
  color: var(--text-primary);
  background: var(--bg-card);
}

.navLink.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 2px;
  background: var(--accent-gradient);
  border-radius: 1px;
}

.ctaBtn {
  margin-left: 0.75rem;
  padding: 0.5rem 1.25rem;
  background: var(--accent-gradient);
  color: #fff !important;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
  box-shadow: 0 0 20px var(--glow-purple);
}

.ctaBtn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  box-shadow: 0 4px 30px var(--glow-purple);
  color: #fff !important;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: var(--transition);
  transform-origin: center;
}

.hamburger.hamburgerOpen span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.hamburger.hamburgerOpen span:nth-child(2) {
  opacity: 0;
}

.hamburger.hamburgerOpen span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.mobileMenu {
  display: none;
  flex-direction: column;
  padding: 0 2rem 1.5rem;
  gap: 0.25rem;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
}

.mobileMenu.mobileMenuOpen {
  max-height: 500px;
}

.mobileLink {
  padding: 0.75rem 1rem;
  color: var(--text-secondary);
  font-size: 1rem;
  border-radius: 8px;
  text-decoration: none;
  transition: var(--transition);
}

.mobileLink:hover {
  color: var(--text-primary);
  background: var(--bg-card);
}

.mobileCta {
  margin-top: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--accent-gradient);
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }
  .hamburger {
    display: flex;
  }
  .mobileMenu {
    display: flex;
  }
}
`);

// ─── Hero ─────────────────────────────────────────────────────────────────────
write('src/components/Hero/Hero.tsx', `import { useEffect, useRef } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import styles from './Hero.module.css';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, []);

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.grid} />

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for opportunities
        </div>

        <h1 ref={titleRef} className={styles.title}>
          Hi, I'm{' '}
          <span className={styles.gradientText}>{PORTFOLIO_DATA.name}</span>
        </h1>

        <h2 className={styles.role}>{PORTFOLIO_DATA.role}</h2>

        <p className={styles.tagline}>{PORTFOLIO_DATA.tagline}</p>

        <div className={styles.techPills}>
          {['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'].map(tech => (
            <span key={tech} className={styles.pill}>{tech}</span>
          ))}
        </div>

        <div className={styles.cta}>
          <a
            href="#projects"
            className={styles.ctaPrimary}
            onClick={e => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className={styles.ctaSecondary}
            onClick={e => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get In Touch
          </a>
        </div>

        <div className={styles.statsRow}>
          {PORTFOLIO_DATA.stats.map(stat => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <button className={styles.scrollDown} onClick={handleScrollDown} aria-label="Scroll down">
        <span className={styles.scrollDot} />
      </button>
    </section>
  );
}
`);

write('src/components/Hero/Hero.module.css', `.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 6rem 2rem 4rem;
}

.orb1 {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 111, 255, 0.15) 0%, transparent 70%);
  top: -10%;
  right: -10%;
  animation: float 8s ease-in-out infinite;
  pointer-events: none;
}

.orb2 {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%);
  bottom: -5%;
  left: -5%;
  animation: float 10s ease-in-out infinite reverse;
  pointer-events: none;
}

.grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  mask-image: radial-gradient(ellipse at center, transparent 20%, black 80%);
  -webkit-mask-image: radial-gradient(ellipse at center, transparent 20%, black 80%);
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.97); }
}

.content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  width: 100%;
  text-align: center;
  animation: fadeUp 0.8s ease forwards;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  background: rgba(124, 111, 255, 0.1);
  border: 1px solid rgba(124, 111, 255, 0.3);
  border-radius: 100px;
  font-size: 0.8rem;
  color: var(--accent-purple);
  margin-bottom: 1.5rem;
  animation: fadeUp 0.8s ease 0.1s both;
}

.badgeDot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px #22c55e;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.title {
  font-size: clamp(2.5rem, 7vw, 5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  animation: fadeUp 0.8s ease 0.2s both;
}

.gradientText {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.role {
  font-size: clamp(1.2rem, 3vw, 1.6rem);
  font-weight: 400;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
  animation: fadeUp 0.8s ease 0.3s both;
}

.tagline {
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  color: var(--text-muted);
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.7;
  animation: fadeUp 0.8s ease 0.4s both;
}

.techPills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 2.5rem;
  animation: fadeUp 0.8s ease 0.5s both;
}

.pill {
  padding: 0.35rem 0.9rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: 100px;
  font-size: 0.8rem;
  color: var(--text-secondary);
  transition: var(--transition);
}

.pill:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
}

.cta {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;
  animation: fadeUp 0.8s ease 0.6s both;
}

.ctaPrimary {
  padding: 0.85rem 2rem;
  background: var(--accent-gradient);
  color: #fff;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: var(--transition);
  box-shadow: 0 4px 30px var(--glow-purple);
}

.ctaPrimary:hover {
  opacity: 0.9;
  transform: translateY(-2px);
  box-shadow: 0 8px 40px var(--glow-purple);
  color: #fff;
}

.ctaSecondary {
  padding: 0.85rem 2rem;
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-glass);
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: var(--transition);
  backdrop-filter: blur(10px);
}

.ctaSecondary:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
  transform: translateY(-2px);
}

.statsRow {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border-glass);
  border: 1px solid var(--border-glass);
  border-radius: 16px;
  overflow: hidden;
  max-width: 640px;
  margin: 0 auto;
  animation: fadeUp 0.8s ease 0.7s both;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.25rem 0.75rem;
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  gap: 0.25rem;
  transition: var(--transition);
}

.stat:hover {
  background: rgba(124, 111, 255, 0.08);
}

.statValue {
  font-size: 1.5rem;
  font-weight: 700;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.statLabel {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.scrollDown {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 50px;
  border: 2px solid var(--border-glass);
  border-radius: 15px;
  background: none;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 8px;
  animation: fadeUp 0.8s ease 1s both;
}

.scrollDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-purple);
  animation: scrollBounce 1.5s ease-in-out infinite;
}

@keyframes scrollBounce {
  0%, 100% { transform: translateY(0); opacity: 1; }
  50% { transform: translateY(14px); opacity: 0.3; }
}

@media (max-width: 600px) {
  .statsRow {
    grid-template-columns: repeat(2, 1fr);
  }
  .hero {
    padding: 5rem 1.5rem 3rem;
  }
}
`);

// ─── About ────────────────────────────────────────────────────────────────────
write('src/components/About/About.tsx', `import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="Who I Am"
          title="About Me"
          description="A brief introduction to my journey and passion."
        />

        <div className={styles.grid}>
          <div className={styles.textContent}>
            <p className={styles.bio}>{PORTFOLIO_DATA.about}</p>

            <div className={styles.highlights}>
              {[
                { icon: '\\uD83C\\uDFAF', label: 'Focus Areas', value: 'Scalable Architecture, Real-time Systems, Performance' },
                { icon: '\\uD83C\\uDF31', label: 'Currently Exploring', value: 'Edge Computing, AI Integration, Web Assembly' },
                { icon: '\\uD83D\\uDCCD', label: 'Open To', value: 'Remote / Hybrid Opportunities Worldwide' },
              ].map(item => (
                <div key={item.label} className={styles.highlightItem}>
                  <span className={styles.highlightIcon}>{item.icon}</span>
                  <div>
                    <span className={styles.highlightLabel}>{item.label}</span>
                    <span className={styles.highlightValue}>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className={styles.contactBtn}
              onClick={e => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Let's Work Together \\u2192
            </a>
          </div>

          <div className={styles.statsGrid}>
            {PORTFOLIO_DATA.stats.map((stat, i) => (
              <div key={stat.label} className={styles.statCard} style={{ animationDelay: \`\${i * 0.1}s\` }}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}

            <div className={styles.decorCard}>
              <div className={styles.decorOrb} />
              <span className={styles.decorText}>Open to<br />new challenges</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/About/About.module.css', `.section {
  padding: 7rem 2rem;
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.textContent {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.bio {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.highlights {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.highlightItem {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: 12px;
  transition: var(--transition);
}

.highlightItem:hover {
  border-color: rgba(124, 111, 255, 0.3);
  background: rgba(124, 111, 255, 0.05);
}

.highlightIcon {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.highlightLabel {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.2rem;
}

.highlightValue {
  display: block;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.contactBtn {
  align-self: flex-start;
  padding: 0.85rem 2rem;
  background: var(--accent-gradient);
  color: #fff;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: var(--transition);
  box-shadow: 0 4px 20px var(--glow-purple);
}

.contactBtn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px var(--glow-purple);
  color: #fff;
}

.statsGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.statCard {
  padding: 2rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  text-align: center;
  transition: var(--transition);
  animation: fadeUp 0.6s ease both;
}

.statCard:hover {
  border-color: rgba(124, 111, 255, 0.4);
  transform: translateY(-4px);
  box-shadow: 0 8px 30px var(--glow-purple);
}

.statValue {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.statLabel {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.decorCard {
  grid-column: 1 / -1;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(124, 111, 255, 0.1), rgba(0, 212, 255, 0.05));
  border: 1px solid rgba(124, 111, 255, 0.2);
  border-radius: var(--radius-card);
  display: flex;
  align-items: center;
  gap: 1rem;
  overflow: hidden;
  position: relative;
}

.decorOrb {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--accent-gradient);
  opacity: 0.3;
  flex-shrink: 0;
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.decorText {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}
`);

// ─── Skills ───────────────────────────────────────────────────────────────────
write('src/components/Skills/Skills.tsx', `import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="What I Know"
          title="Skills & Technologies"
          description="A curated set of technologies I use to build scalable, modern applications."
        />

        <div className={styles.grid}>
          {PORTFOLIO_DATA.skills.map((group, i) => (
            <div key={group.category} className={styles.card} style={{ animationDelay: \`\${i * 0.1}s\` }}>
              <h3 className={styles.category}>{group.category}</h3>
              <div className={styles.pills}>
                {group.items.map(skill => (
                  <span key={skill} className={styles.pill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/Skills/Skills.module.css', `.section {
  padding: 7rem 2rem;
  position: relative;
  background: linear-gradient(180deg, transparent 0%, rgba(124, 111, 255, 0.03) 50%, transparent 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.card {
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  backdrop-filter: blur(10px);
  transition: var(--transition);
  animation: fadeUp 0.6s ease both;
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent-gradient);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.card:hover {
  border-color: rgba(124, 111, 255, 0.3);
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(124, 111, 255, 0.1);
}

.card:hover::before {
  transform: scaleX(1);
}

.category {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.25rem;
}

.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pill {
  padding: 0.4rem 0.9rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-glass);
  border-radius: 100px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  transition: var(--transition);
  cursor: default;
}

.pill:hover {
  background: rgba(124, 111, 255, 0.15);
  border-color: rgba(124, 111, 255, 0.4);
  color: var(--accent-purple);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`);

// ─── Experience ───────────────────────────────────────────────────────────────
write('src/components/Experience/Experience.tsx', `import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="My Journey"
          title="Work Experience"
          description="A timeline of my professional career building impactful products."
        />

        <div className={styles.timeline}>
          {PORTFOLIO_DATA.experiences.map((exp, i) => (
            <div
              key={i}
              className={\`\${styles.item} \${i % 2 === 0 ? styles.left : styles.right}\`}
            >
              <div className={styles.dot} />
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <p className={styles.description}>{exp.description}</p>
                <div className={styles.tech}>
                  {exp.tech.map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className={styles.line} />
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/Experience/Experience.module.css', `.section {
  padding: 7rem 2rem;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(to bottom, transparent, var(--accent-purple), var(--accent-cyan), transparent);
  transform: translateX(-50%);
}

.item {
  display: grid;
  grid-template-columns: 1fr 2px 1fr;
  align-items: center;
  gap: 2rem;
  position: relative;
}

.item.left .card {
  grid-column: 1;
  grid-row: 1;
  text-align: right;
}

.item.left .dot {
  grid-column: 2;
}

.item.right .card {
  grid-column: 3;
  grid-row: 1;
}

.item.right .dot {
  grid-column: 2;
}

.item.right .card .tech {
  justify-content: flex-start;
}

.item.left .card .tech {
  justify-content: flex-end;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent-gradient);
  box-shadow: 0 0 0 4px rgba(124, 111, 255, 0.2);
  justify-self: center;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.card {
  padding: 1.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  transition: var(--transition);
  animation: fadeIn 0.5s ease both;
}

.card:hover {
  border-color: rgba(124, 111, 255, 0.3);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.cardHeader {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.role {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.2rem;
}

.company {
  font-size: 0.9rem;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 500;
}

.period {
  font-size: 0.78rem;
  color: var(--text-muted);
  white-space: nowrap;
  padding: 0.3rem 0.75rem;
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border-glass);
  border-radius: 100px;
}

.description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.techPill {
  padding: 0.25rem 0.7rem;
  background: rgba(124, 111, 255, 0.1);
  border: 1px solid rgba(124, 111, 255, 0.2);
  border-radius: 100px;
  font-size: 0.75rem;
  color: var(--accent-purple);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 700px) {
  .line {
    left: 8px;
  }

  .item,
  .item.left,
  .item.right {
    display: flex;
    flex-direction: row;
    gap: 1.25rem;
    align-items: flex-start;
  }

  .dot {
    flex-shrink: 0;
    margin-top: 1.5rem;
  }

  .item.left .card,
  .item.right .card {
    text-align: left;
    grid-column: auto;
    grid-row: auto;
    flex: 1;
  }

  .item.left .card .tech,
  .item.right .card .tech {
    justify-content: flex-start;
  }

  .item.left .dot,
  .item.right .dot {
    grid-column: auto;
  }

  .cardHeader {
    flex-direction: column;
    gap: 0.5rem;
  }
}
`);

// ─── Projects ─────────────────────────────────────────────────────────────────
write('src/components/Projects/Projects.tsx', `import { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './Projects.module.css';

const ALL_TYPES = ['All', 'Enterprise', 'Full Stack', 'Backend'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(p => p.type === filter);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="My Work"
          title="Featured Projects"
          description="A selection of real-world, enterprise-grade projects I've built or contributed to."
        />

        <div className={styles.filters}>
          {ALL_TYPES.map(type => (
            <button
              key={type}
              className={\`\${styles.filterBtn} \${filter === type ? styles.active : ''}\`}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project, i) => (
            <div key={project.title} className={styles.card} style={{ animationDelay: \`\${i * 0.05}s\` }}>
              <div className={styles.cardTop}>
                <span className={styles.typeBadge}>{project.type}</span>
                <div className={styles.cardLinks}>
                  <a href={project.link} className={styles.linkIcon} aria-label="Live demo" title="Live demo">\\u2197</a>
                  <a href={project.repo} className={styles.linkIcon} aria-label="Source code" title="Source code">\\u2325</a>
                </div>
              </div>

              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>

              <div className={styles.tech}>
                {project.tech.map(t => (
                  <span key={t} className={styles.techPill}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/Projects/Projects.module.css', `.section {
  padding: 7rem 2rem;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 212, 255, 0.02) 50%, transparent 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.filters {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.filterBtn {
  padding: 0.5rem 1.25rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: 100px;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.filterBtn:hover {
  border-color: rgba(124, 111, 255, 0.3);
  color: var(--text-primary);
}

.filterBtn.active {
  background: var(--accent-gradient);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 4px 20px var(--glow-purple);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  transition: var(--transition);
  animation: fadeUp 0.5s ease both;
  position: relative;
  overflow: hidden;
  gap: 0.75rem;
}

.card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--accent-gradient);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.card:hover {
  border-color: rgba(124, 111, 255, 0.4);
  transform: translateY(-6px);
  box-shadow: 0 16px 50px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(124, 111, 255, 0.1);
}

.card:hover::after {
  opacity: 0.03;
}

.cardTop {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.typeBadge {
  padding: 0.25rem 0.7rem;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 100px;
  font-size: 0.72rem;
  color: var(--accent-cyan);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.cardLinks {
  display: flex;
  gap: 0.5rem;
}

.linkIcon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-glass);
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 1rem;
  text-decoration: none;
  transition: var(--transition);
}

.linkIcon:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
}

.title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
}

.description {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.7;
  flex: 1;
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: auto;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-glass);
}

.techPill {
  padding: 0.25rem 0.65rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-glass);
  border-radius: 100px;
  font-size: 0.75rem;
  color: var(--text-muted);
  transition: var(--transition);
}

.techPill:hover {
  color: var(--text-secondary);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`);

// ─── Achievements ─────────────────────────────────────────────────────────────
write('src/components/Achievements/Achievements.tsx', `import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './Achievements.module.css';

export default function Achievements() {
  return (
    <section id="achievements" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="Proud Moments"
          title="Achievements"
          description="Milestones and recognitions that define my professional journey."
        />

        <div className={styles.grid}>
          {PORTFOLIO_DATA.achievements.map((item, i) => (
            <div key={item.title} className={styles.card} style={{ animationDelay: \`\${i * 0.08}s\` }}>
              <span className={styles.icon}>{item.icon}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/Achievements/Achievements.module.css', `.section {
  padding: 7rem 2rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card {
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  transition: var(--transition);
  animation: fadeUp 0.5s ease both;
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent-gradient);
  transform: scaleX(0);
  transition: transform 0.3s ease;
  transform-origin: left;
}

.card:hover {
  border-color: rgba(124, 111, 255, 0.3);
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.card:hover::before {
  transform: scaleX(1);
}

.icon {
  display: block;
  font-size: 2.2rem;
  margin-bottom: 1rem;
}

.title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
}

.description {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`);

// ─── Contact ──────────────────────────────────────────────────────────────────
write('src/components/Contact/Contact.tsx', `import { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          subtitle="Get In Touch"
          title="Let's Work Together"
          description="Have a project in mind or want to discuss opportunities? I'd love to hear from you."
        />

        <div className={styles.grid}>
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Contact Information</h3>
            <p className={styles.infoDesc}>
              I'm currently open to senior/lead full-stack roles and exciting freelance projects.
              Let's build something great together.
            </p>

            <div className={styles.contacts}>
              <a href={\`mailto:\${PORTFOLIO_DATA.email}\`} className={styles.contactItem}>
                <span className={styles.contactIcon}>\\u2709\\uFE0F</span>
                <div>
                  <span className={styles.contactLabel}>Email</span>
                  <span className={styles.contactValue}>{PORTFOLIO_DATA.email}</span>
                </div>
              </a>
              <a href={PORTFOLIO_DATA.github} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}>\\u26A1</span>
                <div>
                  <span className={styles.contactLabel}>GitHub</span>
                  <span className={styles.contactValue}>github.com/yourusername</span>
                </div>
              </a>
              <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}>\\uD83D\\uDCBC</span>
                <div>
                  <span className={styles.contactLabel}>LinkedIn</span>
                  <span className={styles.contactValue}>linkedin.com/in/yourusername</span>
                </div>
              </a>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {sent ? (
              <div className={styles.successMsg}>
                <span>\\uD83C\\uDF89</span>
                <p>Thanks for reaching out! I'll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.label}>Name</label>
                    <input
                      className={styles.input}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Email</label>
                    <input
                      className={styles.input}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={styles.textarea}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Send Message \\u2192
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
`);

write('src/components/Contact/Contact.module.css', `.section {
  padding: 7rem 2rem;
  background: linear-gradient(180deg, transparent 0%, rgba(124, 111, 255, 0.03) 50%, transparent 100%);
}

.container {
  max-width: 1100px;
  margin: 0 auto;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 4rem;
  align-items: start;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.infoTitle {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
}

.infoDesc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.contacts {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contactItem {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: 12px;
  text-decoration: none;
  transition: var(--transition);
}

.contactItem:hover {
  border-color: rgba(124, 111, 255, 0.3);
  transform: translateX(4px);
}

.contactIcon {
  font-size: 1.3rem;
  flex-shrink: 0;
}

.contactLabel {
  display: block;
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.15rem;
}

.contactValue {
  display: block;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 2.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  backdrop-filter: blur(10px);
}

.formRow {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.input,
.textarea {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-glass);
  border-radius: 10px;
  padding: 0.75rem 1rem;
  color: var(--text-primary);
  font-size: 0.95rem;
  font-family: inherit;
  transition: var(--transition);
  width: 100%;
  resize: vertical;
}

.input::placeholder,
.textarea::placeholder {
  color: var(--text-muted);
}

.input:focus,
.textarea:focus {
  outline: none;
  border-color: var(--accent-purple);
  background: rgba(124, 111, 255, 0.05);
  box-shadow: 0 0 0 3px rgba(124, 111, 255, 0.1);
}

.submitBtn {
  padding: 0.9rem 2rem;
  background: var(--accent-gradient);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  align-self: flex-start;
  box-shadow: 0 4px 20px var(--glow-purple);
}

.submitBtn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px var(--glow-purple);
}

.successMsg {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  font-size: 1rem;
  color: var(--text-secondary);
  text-align: center;
  justify-content: center;
  min-height: 200px;
}

.successMsg span {
  font-size: 2rem;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  .formRow {
    grid-template-columns: 1fr;
  }
}
`);

// ─── Footer ───────────────────────────────────────────────────────────────────
write('src/components/Footer/Footer.tsx', `import { PORTFOLIO_DATA } from '../../data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              <span className={styles.logoAccent}>&lt;</span>
              {PORTFOLIO_DATA.name.split(' ')[0]}
              <span className={styles.logoAccent}>/&gt;</span>
            </span>
            <p className={styles.tagline}>{PORTFOLIO_DATA.role} \\u00B7 {PORTFOLIO_DATA.experienceYears}+ Years</p>
          </div>

          <nav className={styles.links}>
            {[
              { label: 'About', href: '#about' },
              { label: 'Skills', href: '#skills' },
              { label: 'Projects', href: '#projects' },
              { label: 'Contact', href: '#contact' },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                className={styles.link}
                onClick={e => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.socials}>
            <a href={PORTFOLIO_DATA.github} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a href={PORTFOLIO_DATA.twitter} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>\\u00A9 {year} {PORTFOLIO_DATA.name}. Crafted with React & TypeScript.</p>
          <a href="/games/wordle" className={styles.gameLink}>\\uD83D\\uDFE9 Play Wordle</a>
        </div>
      </div>
    </footer>
  );
}
`);

write('src/components/Footer/Footer.module.css', `.footer {
  border-top: 1px solid var(--border-glass);
  padding: 3rem 2rem 2rem;
  background: var(--bg-secondary);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  flex-wrap: wrap;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-glass);
  margin-bottom: 1.5rem;
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.logo {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
}

.logoAccent {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.tagline {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  align-items: center;
}

.link {
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.link:hover {
  color: var(--text-primary);
}

.socials {
  display: flex;
  gap: 0.75rem;
}

.social {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: 10px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.social:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
  transform: translateY(-2px);
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.bottom p {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.gameLink {
  font-size: 0.85rem;
  color: var(--text-muted);
  text-decoration: none;
  transition: var(--transition);
}

.gameLink:hover {
  color: var(--accent-purple);
}
`);

// ─── pages/Portfolio ──────────────────────────────────────────────────────────
write('src/pages/Portfolio/index.tsx', `import { lazy, Suspense } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import Footer from '../../components/Footer/Footer';
import styles from './Portfolio.module.css';

const About = lazy(() => import('../../components/About/About'));
const Skills = lazy(() => import('../../components/Skills/Skills'));
const Experience = lazy(() => import('../../components/Experience/Experience'));
const Projects = lazy(() => import('../../components/Projects/Projects'));
const Achievements = lazy(() => import('../../components/Achievements/Achievements'));
const Contact = lazy(() => import('../../components/Contact/Contact'));

const SectionLoader = () => <div className={styles.sectionLoader} />;

export default function Portfolio() {
  return (
    <div className={styles.root}>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
`);

write('src/pages/Portfolio/Portfolio.module.css', `.root {
  min-height: 100vh;
  background: var(--bg-primary);
}

.sectionLoader {
  height: 400px;
  background: var(--bg-primary);
}
`);

// ─── pages/Games ──────────────────────────────────────────────────────────────
write('src/pages/Games/index.tsx', `import { Link, Routes, Route } from 'react-router-dom';
import Wordle from '../../Games/wordle/index.js';
import styles from './Games.module.css';

export default function GamesHub() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.backLink}>\\u2190 Back to Portfolio</Link>
        <h1 className={styles.title}>Games</h1>
      </nav>
      <Routes>
        <Route index element={<GamesList />} />
        <Route path="wordle" element={<Wordle />} />
      </Routes>
    </div>
  );
}

function GamesList() {
  return (
    <div className={styles.gamesList}>
      <Link to="wordle" className={styles.gameCard}>
        <span className={styles.gameIcon}>\\uD83D\\uDFE9</span>
        <span className={styles.gameName}>Wordle</span>
      </Link>
    </div>
  );
}
`);

write('src/pages/Games/Games.module.css', `.container {
  min-height: 100vh;
  background: var(--bg-primary);
  padding: 2rem;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
}

.backLink {
  color: var(--accent-purple);
  font-size: 0.9rem;
  transition: var(--transition);
}

.backLink:hover {
  color: var(--accent-cyan);
}

.title {
  color: var(--text-primary);
  font-size: 1.5rem;
}

.gamesList {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.gameCard {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-card);
  color: var(--text-primary);
  text-decoration: none;
  transition: var(--transition);
}

.gameCard:hover {
  border-color: var(--accent-purple);
  transform: translateY(-4px);
  color: var(--text-primary);
}

.gameIcon {
  font-size: 2.5rem;
}

.gameName {
  font-size: 1rem;
  font-weight: 500;
}
`);

console.log('\nAll files created successfully!\n');
console.log('Next steps:');
console.log('  1. yarn install   (installs react-router-dom)');
console.log('  2. yarn build     (verify TypeScript + build)');
console.log('  3. yarn dev       (start dev server)\n');
