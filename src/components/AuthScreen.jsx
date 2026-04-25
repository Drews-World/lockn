import { useState } from 'react';
import styles from './AuthScreen.module.css';

export default function AuthScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login'); // 'login' | 'signup'

  function handleSubmit(e) {
    e.preventDefault();
    onLogin();
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.logo}>LOCKN</div>
      <div className={styles.tagline}>Are you locked in?</div>

      <div className={styles.card}>
        <form onSubmit={handleSubmit}>
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />

          <label className={styles.label}>Password</label>
          <input
            className={styles.input}
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />

          <button className={styles.primaryBtn} type="submit">
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerText}>or</span>
          <div className={styles.dividerLine} />
        </div>

        <button
          className={styles.secondaryBtn}
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
        >
          {mode === 'login' ? 'Create an account' : 'Back to log in'}
        </button>
      </div>
    </div>
  );
}
