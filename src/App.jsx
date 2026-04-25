import { useState } from 'react';
import AuthScreen from './components/AuthScreen';
import OnboardScreen from './components/OnboardScreen';
import MainApp from './components/MainApp';

// Shared color config used across the whole app
export const COLORS = {
  blue:   { hex: '#00aaff', label: 'LOCKED IN',      glow: '0 0 28px rgba(0,170,255,0.5)' },
  green:  { hex: '#00ff88', label: 'HOLDING STRONG', glow: '0 0 28px rgba(0,255,136,0.45)' },
  yellow: { hex: '#ffaa00', label: 'SLIPPING',        glow: '0 0 28px rgba(255,170,0,0.45)' },
  red:    { hex: '#ff4444', label: 'LOST THE DAY',    glow: '0 0 28px rgba(255,68,68,0.45)' },
};

export function colorFromHours(h) {
  if (h >= 6) return 'blue';
  if (h >= 4) return 'green';
  if (h >= 2) return 'yellow';
  return 'red';
}

export default function App() {
  // screen: 'auth' | 'onboard' | 'app'
  const [screen, setScreen] = useState('auth');

  // Shared app state lifted here so onboarding can seed it
  const [pairedDevice, setPairedDevice] = useState(null);
  const [permissions, setPermissions] = useState({ motion: false, haptic: false });

  return (
    <>
      {screen === 'auth' && (
        <AuthScreen onLogin={() => setScreen('onboard')} />
      )}
      {screen === 'onboard' && (
        <OnboardScreen
          permissions={permissions}
          setPermissions={setPermissions}
          pairedDevice={pairedDevice}
          setPairedDevice={setPairedDevice}
          onComplete={() => setScreen('app')}
        />
      )}
      {screen === 'app' && (
        <MainApp
          pairedDevice={pairedDevice}
          setPairedDevice={setPairedDevice}
        />
      )}
    </>
  );
}
