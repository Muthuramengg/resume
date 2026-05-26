import { PORTFOLIO_DATA } from '../../data/portfolio';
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
            <div key={group.category} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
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
