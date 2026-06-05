import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, saveAuth } from '../services/authService';

/**
 * Login page – polished split-panel design.
 * Left: branding panel | Right: login form
 * Redirects to admin dashboard or user dashboard after successful login.
 */
function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      saveAuth(data);
      navigate(data.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Quick-fill demo credentials
  const fillCredentials = (role) => {
    if (role === 'admin') {
      setForm({ email: 'admin@gmail.com', password: 'admin123' });
    } else {
      setForm({ email: 'user@gmail.com', password: 'user123' });
    }
    setError('');
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* ── Left branding panel ── */}
        <div style={styles.leftPanel}>
          <div style={styles.leftContent}>
            <div style={styles.logo}>🎯</div>
            <h1 style={styles.brandName}>QuizApp</h1>
            <p style={styles.brandTagline}>
              Test your knowledge.<br />
              Track your progress.<br />
              Beat the clock.
            </p>

            {/* Feature bullets */}
            <ul style={styles.featureList}>
              {[
                '📚 Multiple topic quizzes',
                '⏱️ Timed challenges',
                '📊 Instant score results',
                '🏆 Track your history',
              ].map((f) => (
                <li key={f} style={styles.featureItem}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div style={styles.rightPanel}>
          <div style={styles.formWrapper}>
            <h2 style={styles.formTitle}>Welcome back 👋</h2>
            <p style={styles.formSubtitle}>Sign in to your account</p>

            {/* Error alert */}
            {error && (
              <div style={styles.errorBox} role="alert">
                <span>⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label>
                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}>📧</span>
                  <input
                    type="email"
                    name="email"
                    style={styles.input}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Password</label>
                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}>🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    style={{ ...styles.input, paddingRight: '44px' }}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    style={styles.eyeBtn}
                    onClick={() => setShowPassword((v) => !v)}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={loading ? { ...styles.submitBtn, ...styles.submitBtnDisabled } : styles.submitBtn}
                disabled={loading}
              >
                {loading ? (
                  <span style={styles.spinnerRow}>
                    <span style={styles.spinner} /> Signing in...
                  </span>
                ) : 'Sign In →'}
              </button>
            </form>

            <div style={styles.divider}>
              <span style={styles.dividerLine} />
              <span style={styles.dividerText}>or try demo accounts</span>
              <span style={styles.dividerLine} />
            </div>

            {/* Demo credential buttons */}
            <div style={styles.demoRow}>
              <button
                type="button"
                style={styles.demoBtn}
                onClick={() => fillCredentials('admin')}
              >
                🛠️ Admin Demo
              </button>
              <button
                type="button"
                style={{ ...styles.demoBtn, ...styles.demoBtnUser }}
                onClick={() => fillCredentials('user')}
              >
                👤 User Demo
              </button>
            </div>

            {/* Demo credentials info */}
            <div style={styles.credBox}>
              <div style={styles.credRow}>
                <span style={styles.credBadge}>ADMIN</span>
                <span style={styles.credText}>admin@gmail.com &nbsp;/&nbsp; admin123</span>
              </div>
              <div style={styles.credRow}>
                <span style={{ ...styles.credBadge, background: '#198754' }}>USER</span>
                <span style={styles.credText}>user@gmail.com &nbsp;/&nbsp; user123</span>
              </div>
            </div>

            <p style={styles.registerText}>
              Don't have an account?{' '}
              <Link to="/register" style={styles.registerLink}>Register here</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ── Inline styles ──────────────────────────────────────────── */
const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  card: {
    display: 'flex',
    width: '100%',
    maxWidth: 900,
    minHeight: 560,
    borderRadius: 20,
    overflow: 'hidden',
    boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
  },

  /* Left panel */
  leftPanel: {
    flex: 1,
    background: 'linear-gradient(160deg, #0d6efd 0%, #0a4fcc 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 40px',
    color: '#fff',
  },
  leftContent: {
    textAlign: 'center',
  },
  logo: {
    fontSize: 64,
    lineHeight: 1,
    marginBottom: 12,
    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
  },
  brandName: {
    fontSize: 36,
    fontWeight: 800,
    letterSpacing: '-1px',
    marginBottom: 12,
    color: '#fff',
  },
  brandTagline: {
    fontSize: 16,
    lineHeight: 1.8,
    opacity: 0.88,
    marginBottom: 32,
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    textAlign: 'left',
    display: 'inline-block',
  },
  featureItem: {
    fontSize: 14,
    padding: '6px 0',
    opacity: 0.9,
  },

  /* Right panel */
  rightPanel: {
    flex: 1,
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 40px',
  },
  formWrapper: {
    width: '100%',
    maxWidth: 360,
  },
  formTitle: {
    fontSize: 26,
    fontWeight: 800,
    color: '#1a1a2e',
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 24,
  },

  /* Error box */
  errorBox: {
    background: '#fff5f5',
    border: '1px solid #f5c2c7',
    color: '#842029',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: 14,
    marginBottom: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },

  /* Input fields */
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 6,
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    fontSize: 16,
    pointerEvents: 'none',
    zIndex: 1,
  },
  input: {
    width: '100%',
    padding: '11px 12px 11px 40px',
    border: '1.5px solid #dee2e6',
    borderRadius: 10,
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
    color: '#212529',
    background: '#f8f9fa',
  },
  eyeBtn: {
    position: 'absolute',
    right: 10,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 16,
    padding: '4px',
    lineHeight: 1,
  },

  /* Submit button */
  submitBtn: {
    width: '100%',
    padding: '13px',
    background: 'linear-gradient(135deg, #0d6efd, #0a4fcc)',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.3px',
    marginTop: 4,
    transition: 'opacity 0.2s',
    boxShadow: '0 4px 14px rgba(13,110,253,0.4)',
  },
  submitBtnDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  spinnerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  spinner: {
    display: 'inline-block',
    width: 16,
    height: 16,
    border: '2px solid rgba(255,255,255,0.4)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },

  /* Divider */
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    margin: '20px 0 14px',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: '#e9ecef',
    display: 'block',
  },
  dividerText: {
    fontSize: 12,
    color: '#adb5bd',
    whiteSpace: 'nowrap',
  },

  /* Demo buttons */
  demoRow: {
    display: 'flex',
    gap: 10,
    marginBottom: 14,
  },
  demoBtn: {
    flex: 1,
    padding: '9px 10px',
    background: '#fff',
    border: '1.5px solid #0d6efd',
    color: '#0d6efd',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  demoBtnUser: {
    border: '1.5px solid #198754',
    color: '#198754',
  },

  /* Credentials info box */
  credBox: {
    background: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: 8,
    padding: '10px 12px',
    marginBottom: 18,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  credRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  credBadge: {
    background: '#dc3545',
    color: '#fff',
    borderRadius: 4,
    padding: '2px 6px',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.5px',
    flexShrink: 0,
  },
  credText: {
    fontSize: 12,
    color: '#495057',
    fontFamily: 'monospace',
  },

  /* Register link */
  registerText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#6c757d',
    margin: 0,
  },
  registerLink: {
    color: '#0d6efd',
    fontWeight: 600,
    textDecoration: 'none',
  },
};

/* Spinner keyframe – injected once */
if (typeof document !== 'undefined' && !document.getElementById('quiz-spin-style')) {
  const style = document.createElement('style');
  style.id = 'quiz-spin-style';
  style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
}

export default Login;
