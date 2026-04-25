import { useState, useEffect } from 'react';
import { COLORS, colorFromHours } from '../App';
import TodayTab from './TodayTab';
import SetupTab from './SetupTab';
import styles from './MainApp.module.css';

const INITIAL_WEEK = [
  { day: 'Mon', h: 6.1, color: 'blue' },
  { day: 'Tue', h: 4.8, color: 'green' },
  { day: 'Wed', h: 2.3, color: 'yellow' },
  { day: 'Thu', h: 5.9, color: 'blue' },
  { day: 'Fri', h: 3.4, color: 'yellow' },
  { day: 'Sat', h: 7.0, color: 'blue' },
  { day: 'Sun', h: 5.2, color: 'green' },
];

export default function MainApp({ pairedDevice, setPairedDevice }) {
  const [tab, setTab] = useState('today');
  const [offScreenHours, setOffScreenHours] = useState(5.2);
  const [pickups, setPickups] = useState(7);
  const [weekData] = useState(INITIAL_WEEK);

  const currentColor = colorFromHours(offScreenHours);
  const colorMeta = COLORS[currentColor];

  // Simulate live pickup events
  useEffect(() => {
    const id = setInterval(() => {
      if (Math.random() < 0.15) {
        setPickups(p => p + 1);
        setOffScreenHours(h => Math.max(0, h - 0.08));
      }
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.shell}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>LOCKN</div>
        <div className={styles.bandPill}>
          <div
            className={styles.bandDot}
            style={{
              background: colorMeta.hex,
              boxShadow: `0 0 6px ${colorMeta.hex}88`,
            }}
          />
          <span
            className={styles.bandLabel}
            style={{ color: pairedDevice ? colorMeta.hex : '#444' }}
          >
            {pairedDevice || 'NO BAND'}
          </span>
        </div>
      </header>

      {/* Tab bar */}
      <nav className={styles.tabBar}>
        <button
          className={`${styles.tab} ${tab === 'today' ? styles.tabActive : ''}`}
          onClick={() => setTab('today')}
        >
          Today
        </button>
        <button
          className={`${styles.tab} ${tab === 'setup' ? styles.tabActive : ''}`}
          onClick={() => setTab('setup')}
        >
          Setup
        </button>
      </nav>

      {/* Tab content */}
      <main className={styles.content}>
        {tab === 'today' && (
          <TodayTab
            offScreenHours={offScreenHours}
            pickups={pickups}
            currentColor={currentColor}
            weekData={weekData}
          />
        )}
        {tab === 'setup' && (
          <SetupTab
            pairedDevice={pairedDevice}
            setPairedDevice={setPairedDevice}
            currentColor={currentColor}
          />
        )}
      </main>
    </div>
  );
}
