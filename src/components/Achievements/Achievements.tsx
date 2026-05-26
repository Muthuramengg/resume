import { PORTFOLIO_DATA } from '../../data/portfolio';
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
            <div key={item.title} className={styles.card} style={{ animationDelay: `${i * 0.08}s` }}>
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
