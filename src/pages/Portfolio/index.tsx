import { lazy, Suspense } from 'react';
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
