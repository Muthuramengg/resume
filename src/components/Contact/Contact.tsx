import { useState } from 'react';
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
              <a href={`mailto:${PORTFOLIO_DATA.email}`} className={styles.contactItem}>
                <span className={styles.contactIcon}>\u2709\uFE0F</span>
                <div>
                  <span className={styles.contactLabel}>Email</span>
                  <span className={styles.contactValue}>{PORTFOLIO_DATA.email}</span>
                </div>
              </a>
              <a href={PORTFOLIO_DATA.github} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}>\u26A1</span>
                <div>
                  <span className={styles.contactLabel}>GitHub</span>
                  <span className={styles.contactValue}>github.com/yourusername</span>
                </div>
              </a>
              <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}>\uD83D\uDCBC</span>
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
                <span>\uD83C\uDF89</span>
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
                  Send Message \u2192
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
