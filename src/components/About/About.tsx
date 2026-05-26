import { PORTFOLIO_DATA } from '../../data/portfolio';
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
                { icon: '\uD83C\uDFAF', label: 'Focus Areas', value: 'Scalable Architecture, Real-time Systems, Performance' },
                { icon: '\uD83C\uDF31', label: 'Currently Exploring', value: 'Edge Computing, AI Integration, Web Assembly' },
                { icon: '\uD83D\uDCCD', label: 'Open To', value: 'Remote / Hybrid Opportunities Worldwide' },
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
              Let's Work Together \u2192
            </a>
          </div>

          <div className={styles.statsGrid}>
            {PORTFOLIO_DATA.stats.map((stat, i) => (
              <div key={stat.label} className={styles.statCard} style={{ animationDelay: `${i * 0.1}s` }}>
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
