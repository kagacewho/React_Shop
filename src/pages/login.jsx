import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import { validation } from '../utils/validation';

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState({ email: false, password: false });
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();

    const newFormError = {
      email: validation.checkText(form.email),
      password: validation.checkText(form.password),
    };

    setFormError(newFormError);

    if (!validation.checkErrors(newFormError)) {
      localStorage.setItem('user', JSON.stringify({ username: form.email.split('@')[0] }));
      onLogin(true);
      navigate(ROUTES.SHOP);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f9fafb',
      padding: '16px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '32px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}>
        <h1 style={{
          fontSize: '30px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '8px'
        }}>Welcome back</h1>
        <p style={{
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '14px',
          marginBottom: '32px'
        }}>Please enter your details to login.</p>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>Email</label>
            <input
              type="email"
              placeholder="hello@guardian.com"
              value={form.email}
              onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
              style={{
                padding: '16px',
                fontSize: '16px',
                border: formError.email ? '1px solid #ef4444' : '1px solid #d1d5db',
                borderRadius: '16px',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>Password</label>
              <button type="button" style={{
                fontSize: '14px',
                color: '#555555',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textDecoration: 'underline'
              }} onClick={() => {}}>
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm(prev => ({ ...prev, password: e.target.value }))}
              style={{
                padding: '16px',
                fontSize: '16px',
                border: formError.password ? '1px solid #ef4444' : '1px solid #d1d5db',
                borderRadius: '16px',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: '20px', height: '20px' }}
              />
              <span>Remember me</span>
            </label>
          </div>

          <button type="submit" style={{
            padding: '16px',
            backgroundColor: '#555555',
            color: 'white',
            fontWeight: '500',
            fontSize: '16px',
            borderRadius: '9999px',
            border: 'none',
            cursor: 'pointer'
          }}>
            Login
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '32px 0' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#d1d5db' }}></div>
            <span style={{ color: '#9ca3af', fontSize: '14px', whiteSpace: 'nowrap' }}>OR</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#d1d5db' }}></div>
          </div>

          <button type="button" style={{
            padding: '16px',
            backgroundColor: '#f3f4f6',
            color: '#1f2937',
            fontWeight: '500',
            fontSize: '16px',
            borderRadius: '9999px',
            border: '1px solid #d1d5db',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.34.05-2.33-1.32-3.16-2.56-1.71-2.55-2.92-6.83-1.22-9.81 1.06-1.85 2.97-3.03 5.03-3.07 1.24-.02 2.41.83 3.17.83.76 0 2.18-.92 3.81-.79 1.66.14 3.02 1.02 3.88 2.58-3.47 2.15-2.89 6.38.3 8.32zM15.95 4.75c-.68-1.07-1.88-1.9-3.2-1.95 0 1.31-.47 2.61-1.41 3.47 1.25.14 2.22-.63 2.95-1.66.73-1.03.91-2.32.66-3.86z"/>
            </svg>
            Continue with Apple
          </button>

          <button type="button" style={{
            padding: '16px',
            backgroundColor: '#f3f4f6',
            color: '#1f2937',
            fontWeight: '500',
            fontSize: '16px',
            borderRadius: '9999px',
            border: '1px solid #d1d5db',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <p style={{
            textAlign: 'center',
            fontSize: '14px',
            color: '#6b7280',
            marginTop: '16px'
          }}>
            Don't have an account?{' '}
            <Link to={ROUTES.REGISTER} style={{ color: '#555555', fontWeight: '500' }}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;