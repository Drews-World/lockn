import { useState, useEffect } from 'react';
import { COLORS } from '../App';
import styles from './OnboardScreen.module.css';

const ARC_SEQ = ['blue', 'green', 'yellow', 'red', 'yellow', 'green', 'blue'];

const FAKE_DEVICES = [
  { name: 'LockN-A3F2', rssi: '-42 dBm', color: 'blue' },
  { name: 'LockN-B77C', rssi: '-68 dBm', color: 'green' },
];

export default function OnboardScreen({
  permissions, setPermissions,
  pairedDevice, setPairedDevice,
  onComplete,
}) {
  const [step, setStep] = useState(1);
  const [arcIdx, setArcIdx] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [devicesVisible, setDevicesVisible] = useState(false);

  // Band LED animation
  useEffect(() => {
    const id = setInterval(() => {
      setArcIdx(i => (i + 1) % ARC_SEQ.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  // Start BLE scan when step 3 mounts
  useEffect(() => {
    if (step === 3) {
      setScanning(true);
      setDevicesVisible(false);
      const id = setTimeout(() => {
        setScanning(false);
        setDevicesVisible(true);
      }, 1200);
      return () => clearTimeout(id);
    }
  }, [step]);

  function grantPerm(type) {
    setPermissions(prev => ({ ...prev, [type]: true }));
  }

  const bothGranted = permissions.motion && permissions.haptic;
  const currentColor = COLORS[ARC_SEQ[arcIdx]];

  return (
    <div className={styles.wrapper}>
      {/* ── Step 1: Welcome ── */}
      {step === 1 && (
        <div className={styles.step}>
          <div className={styles.counter}>
            Step <span className={styles.counterNum}>1</span> of 3
          </div>

          <div className={styles.bandVisual}>
            <div
              className={styles.bandRing}
              style={{ borderColor: currentColor.hex + '55' }}
            />
            <div className={styles.bandInner}>
              <div
                className={styles.bandLed}
                style={{
                  background: currentColor.hex,
                  boxShadow: currentColor.glow,
                }}
              />
            </div>
          </div>

          <h1 className={styles.title}>
            You start at Blue.<br />Every pickup costs you.
          </h1>
          <p className={styles.sub}>
            Stay off your phone to protect your color.<br />
            Blue at midnight means you won the day.
          </p>
          <button className={styles.nextBtn} onClick={() => setStep(2)}>
            Get Started
          </button>
        </div>
      )}

      {/* ── Step 2: Permissions ── */}
      {step === 2 && (
        <div className={styles.step}>
          <div className={styles.counter}>
            Step <span className={styles.counterNum}>2</span> of 3
          </div>
          <h1 className={styles.title}>Allow permissions</h1>
          <p className={styles.sub}>
            LockN needs two things to work.<br />
            Nothing is sent to our servers.
          </p>

          <PermBlock
            id="motion"
            icon="📱"
            name="Motion & Activity"
            desc="Detects phone pickups using accelerometer. Runs on-device only."
            granted={permissions.motion}
            onGrant={() => grantPerm('motion')}
          />
          <PermBlock
            id="haptic"
            icon="🔔"
            name="Haptic Feedback"
            desc="Vibrates on pickup detection. Interrupts the reflex."
            granted={permissions.haptic}
            onGrant={() => grantPerm('haptic')}
          />

          <button
            className={styles.nextBtn}
            onClick={() => setStep(3)}
            disabled={!bothGranted}
          >
            Continue
          </button>
          <span className={styles.skipBtn} onClick={() => setStep(3)}>
            skip for now
          </span>
        </div>
      )}

      {/* ── Step 3: Pair device ── */}
      {step === 3 && (
        <div className={styles.step}>
          <div className={styles.counter}>
            Step <span className={styles.counterNum}>3</span> of 3
          </div>
          <h1 className={styles.title}>Pair your band</h1>
          <p className={styles.sub}>
            Hold your band near your device.<br />
            Bluetooth LE required.
          </p>

          <div className={styles.bleScan}>
            {scanning && (
              <div className={styles.scanStatus}>
                <div className={styles.scanDot} />
                Scanning for LockN devices...
              </div>
            )}
            {devicesVisible && (
              <div className={styles.deviceList}>
                {FAKE_DEVICES.map(d => (
                  <DeviceRow
                    key={d.name}
                    device={d}
                    isPaired={pairedDevice === d.name}
                    anyPaired={!!pairedDevice}
                    onPair={() => setPairedDevice(d.name)}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            className={styles.nextBtn}
            onClick={onComplete}
            disabled={!pairedDevice}
          >
            Launch App
          </button>
          <span className={styles.skipBtn} onClick={onComplete}>
            skip — use app only
          </span>
        </div>
      )}
    </div>
  );
}

function PermBlock({ icon, name, desc, granted, onGrant }) {
  return (
    <div
      className={`${styles.permBlock} ${granted ? styles.permGranted : ''}`}
      onClick={!granted ? onGrant : undefined}
    >
      <div className={styles.permIcon}>{icon}</div>
      <div className={styles.permInfo}>
        <div className={styles.permName}>{name}</div>
        <div className={styles.permDesc}>{desc}</div>
      </div>
      <div className={`${styles.permStatus} ${granted ? styles.permStatusGranted : styles.permStatusPending}`}>
        {granted ? 'GRANTED' : 'TAP TO ALLOW'}
      </div>
    </div>
  );
}

function DeviceRow({ device, isPaired, anyPaired, onPair }) {
  const c = COLORS[device.color];
  return (
    <div className={styles.deviceRow}>
      <div
        className={styles.deviceDot}
        style={{ background: c.hex }}
      />
      <div className={styles.deviceName}>{device.name}</div>
      <div className={styles.deviceRssi}>{device.rssi}</div>
      <button
        className={`${styles.deviceBtn} ${isPaired ? styles.deviceBtnPaired : ''}`}
        onClick={!isPaired ? onPair : undefined}
        disabled={!isPaired && anyPaired}
      >
        {isPaired ? 'PAIRED' : 'PAIR'}
      </button>
    </div>
  );
}
