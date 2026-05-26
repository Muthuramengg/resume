import { useEffect, useRef } from 'react';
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
