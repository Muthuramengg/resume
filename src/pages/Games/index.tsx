import { Link, Routes, Route } from 'react-router-dom';
import Wordle from '../../Games/wordle/index.js';
import styles from './Games.module.css';

export default function GamesHub() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.backLink}>\u2190 Back to Portfolio</Link>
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
        <span className={styles.gameIcon}>\uD83D\uDFE9</span>
        <span className={styles.gameName}>Wordle</span>
      </Link>
    </div>
  );
}
