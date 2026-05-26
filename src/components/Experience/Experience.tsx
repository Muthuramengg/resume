import { PORTFOLIO_DATA } from '../../data/portfolio';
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
              className={`${styles.item} ${i % 2 === 0 ? styles.left : styles.right}`}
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
