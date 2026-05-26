import styles from './SectionTitle.module.css';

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
