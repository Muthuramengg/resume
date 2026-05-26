import { useState } from 'react';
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
              className={`${styles.filterBtn} ${filter === type ? styles.active : ''}`}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project, i) => (
            <div key={project.title} className={styles.card} style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={styles.cardTop}>
                <span className={styles.typeBadge}>{project.type}</span>
                <div className={styles.cardLinks}>
                  <a href={project.link} className={styles.linkIcon} aria-label="Live demo" title="Live demo">\u2197</a>
                  <a href={project.repo} className={styles.linkIcon} aria-label="Source code" title="Source code">\u2325</a>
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
