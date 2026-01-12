import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import { validation } from '../utils/validation';

function Register({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState({ email: false, password: false });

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
        }}>Create account</h1>
        <p style={{
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '14px',
          marginBottom: '32px'
        }}>Please enter your details to register.</p>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>Email</label>
            <input
              type="email"
              placeholder="whowhowho@example.com"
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>Password</label>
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
            Register
          </button>

          <p style={{
            textAlign: 'center',
            fontSize: '14px',
            color: '#6b7280',
            marginTop: '16px'
          }}>
            Already have an account?{' '}
            <Link to={ROUTES.LOGIN} style={{ color: '#555555', fontWeight: '500' }}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;