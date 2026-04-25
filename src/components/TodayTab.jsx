import { COLORS } from '../App';
import styles from './TodayTab.module.css';

export default function TodayTab({ offScreenHours, pickups, currentColor, weekData }) {
  const c = COLORS[currentColor];
  const h = Math.floor(offScreenHours);
  const m = Math.round((offScreenHours - h) * 60);
  const pct = Math.min(100, (offScreenHours / 8) * 100);
  const maxH = Math.max(...weekData.map(d => d.h));

  return (
    <div className={styles.wrapper}>
      {/* Arc status card */}
      <div className={styles.arcCard}>
        <div className={styles.arcVis}>
          <div className={styles.arcRing}>
            <div
              className={styles.arcGlow}
              style={{ background: c.hex, boxShadow: c.glow }}
            />
          </div>
        </div>
        <div className={styles.arcInfo}>
          <div className={styles.arcLabel} style={{ color: c.hex }}>
            {c.label}
          </div>
          <div className={styles.arcTime} style={{ color: c.hex }}>
            {h}h {m}m
          </div>
          <div className={styles.arcSub}>off-screen today</div>
          <div className={styles.arcPickups}>
            Pickups intercepted: <span className={styles.arcPickupsNum}>{pickups}</span>
          </div>
          <div className={styles.dayBar}>
            <div
              className={styles.dayBarFill}
              style={{ width: `${pct}%`, background: c.hex }}
            />
          </div>
        </div>
      </div>

      {/* Stat row */}
      <div className={styles.statRow}>
        <StatBox value="4" label="day streak" />
        <StatBox value="7.0h" label="best day this week" />
        <StatBox value={String(pickups)} label="pickups blocked today" />
      </div>

      {/* 7-day chart */}
      <div className={styles.weekChart}>
        <div className={styles.chartLabel}>7-day arc</div>
        <div className={styles.chartBars}>
          {weekData.map(d => {
            const barPct = Math.round((d.h / maxH) * 100);
            return (
              <div key={d.day} className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{
                    height: `${barPct}%`,
                    background: COLORS[d.color].hex,
                    opacity: 0.7,
                  }}
                />
                <div className={styles.barDay}>{d.day}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatBox({ value, label }) {
  return (
    <div className={styles.statBox}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}
