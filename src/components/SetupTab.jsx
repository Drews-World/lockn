import { useState } from 'react';
import { COLORS } from '../App';
import styles from './SetupTab.module.css';

const SWATCH_COLORS = [
  '#0a0a0a', '#1c1c1c', '#f4f4f2', '#e8e0d0',
  '#ff4444', '#ff8844', '#ffaa00', '#00ff88',
  '#00aaff', '#aa55ff', '#ff55aa', '#4488ff',
];

const HAPTIC_LABELS = ['', 'Light', 'Medium', 'Strong'];
const COOLDOWN_LABELS = ['', '10s', '20s', '30s', '45s', '60s'];

export default function SetupTab({ pairedDevice, setPairedDevice, currentColor }) {
  const [strict, setStrict] = useState('aware');
  const [haptic, setHaptic] = useState(2);
  const [cooldown, setCooldown] = useState(3);
  const [shift, setShift] = useState(5);
  const [toggles, setToggles] = useState({
    detect: true,
    silent: true,
    reset: true,
    streak: true,
  });
  const [bandColor, setBandColor] = useState('#0a0a0a');
  const [saved, setSaved] = useState(false);

  function flipToggle(key) {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const c = COLORS[currentColor];

  return (
    <div className={styles.wrapper}>
      {/* Strictness */}
      <Section title="Strictness mode" desc="How aggressively should LockN respond to phone pickups?">
        <div className={styles.strictGrid}>
          {[
            { id: 'aware',  icon: '👁',  name: 'Aware',      desc: 'Single haptic. Gentle reminder.' },
            { id: 'firm',   icon: '⚡',  name: 'Firm',       desc: 'Double haptic. Color shifts faster.' },
            { id: 'locked', icon: '🔒', name: 'Locked In',  desc: 'Max haptic. Every pickup counts.' },
          ].map(s => (
            <button
              key={s.id}
              className={`${styles.strictBtn} ${strict === s.id ? styles.strictActive : ''}`}
              onClick={() => setStrict(s.id)}
            >
              <div className={styles.strictIcon}>{s.icon}</div>
              <div className={styles.strictName}>{s.name}</div>
              <div className={styles.strictDesc}>{s.desc}</div>
            </button>
          ))}
        </div>
      </Section>

      {/* Haptic */}
      <Section title="Haptic intensity" desc="How strong is the buzz when a pickup is detected.">
        <SliderRow
          label="Intensity"
          value={HAPTIC_LABELS[haptic]}
          min={1} max={3} step={1}
          sliderVal={haptic}
          onChange={v => setHaptic(Number(v))}
        />
        <SliderRow
          label="Cooldown between buzzes"
          value={COOLDOWN_LABELS[cooldown]}
          min={1} max={5} step={1}
          sliderVal={cooldown}
          onChange={v => setCooldown(Number(v))}
        />
      </Section>

      {/* Color arc speed */}
      <Section title="Color arc speed" desc="How quickly the band shifts from Blue toward Red.">
        <SliderRow
          label="Pickups to shift one color"
          value={`${shift} pickups`}
          min={2} max={10} step={1}
          sliderVal={shift}
          onChange={v => setShift(Number(v))}
        />
      </Section>

      {/* Behavior toggles */}
      <Section title="Behavior" desc="Fine-tune detection and intervention.">
        {[
          { key: 'detect', name: 'Pickup detection',  desc: 'Accelerometer monitors for phone lift events' },
          { key: 'silent', name: 'Silent hours',       desc: 'Pause haptics from 10 PM – 7 AM' },
          { key: 'reset',  name: 'Midnight reset',     desc: 'Band returns to Blue every morning at 12 AM' },
          { key: 'streak', name: 'Streak tracking',    desc: 'Track consecutive days staying Blue or Green' },
        ].map(t => (
          <ToggleRow
            key={t.key}
            name={t.name}
            desc={t.desc}
            on={toggles[t.key]}
            onToggle={() => flipToggle(t.key)}
          />
        ))}
      </Section>

      {/* Band color picker */}
      <Section title="Band color" desc="Choose your base band color. LED override is separate.">
        <div className={styles.swatchRow}>
          {SWATCH_COLORS.map(hex => (
            <div
              key={hex}
              className={`${styles.swatch} ${bandColor === hex ? styles.swatchActive : ''}`}
              style={{
                background: hex,
                border: hex === '#f4f4f2' || hex === '#e8e0d0'
                  ? '2px solid #333'
                  : `2px solid transparent`,
              }}
              onClick={() => setBandColor(hex)}
            />
          ))}
        </div>
      </Section>

      {/* Paired device */}
      <Section title="Paired device" desc="LockN band connected via Bluetooth LE.">
        {pairedDevice ? (
          <div className={styles.pairedRow}>
            <div
              className={styles.pairedDot}
              style={{ background: c.hex, boxShadow: `0 0 8px ${c.hex}88` }}
            />
            <div className={styles.pairedInfo}>
              <div className={styles.pairedName}>{pairedDevice}</div>
              <div className={styles.pairedMeta}>CONNECTED · BLE · FW 1.0.2</div>
            </div>
            <div className={styles.pairedLive}>LIVE</div>
          </div>
        ) : (
          <div className={styles.noPaired}>
            No band paired.
          </div>
        )}
      </Section>

      <button className={styles.saveBtn} onClick={save}>
        Save Settings
      </button>
      <div className={styles.saveConfirm} style={{ opacity: saved ? 1 : 0 }}>
        Settings saved ✓
      </div>
    </div>
  );
}

/* ── Sub-components ────────────────────────────────────────────────────── */

function Section({ title, desc, children }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>{title}</div>
      <div className={styles.sectionDesc}>{desc}</div>
      {children}
    </div>
  );
}

function SliderRow({ label, value, min, max, step, sliderVal, onChange }) {
  return (
    <>
      <div className={styles.sliderRow}>
        <span className={styles.sliderLabel}>{label}</span>
        <span className={styles.sliderVal}>{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={sliderVal}
        onChange={e => onChange(e.target.value)}
      />
    </>
  );
}

function ToggleRow({ name, desc, on, onToggle }) {
  return (
    <div className={styles.toggleRow}>
      <div className={styles.toggleInfo}>
        <div className={styles.toggleName}>{name}</div>
        <div className={styles.toggleDesc}>{desc}</div>
      </div>
      <div
        className={`${styles.toggle} ${on ? styles.toggleOn : ''}`}
        onClick={onToggle}
      >
        <div className={styles.toggleThumb} />
      </div>
    </div>
  );
}
