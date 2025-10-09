import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: form.role.toLowerCase()
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Registration successful! You may now login.');
        setForm({ name: '', email: '', password: '', role: '' });
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch {
      setError('Registration failed, please try again');
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #e1bee7 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        maxWidth: '500px', 
        width: '100%'
      }}>
        {/* Register Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '32px',
          padding: '50px 40px',
          textAlign: 'center',
          boxShadow: `
            0 25px 50px rgba(156, 39, 176, 0.1),
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `
        }}>
          {/* Header */}
          <div style={{
            marginBottom: '40px'
          }}>
            <div style={{
              fontSize: '3.5rem',
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              🌟
            </div>
            <h1 style={{ 
              color: '#7b1fa2',
              fontSize: '2.5rem',
              fontWeight: '300',
              margin: '0 0 10px 0',
              letterSpacing: '-0.5px'
            }}>
              Join LUCT Reporting
            </h1>
            <p style={{ 
              fontSize: '1.1rem',
              color: '#666',
              lineHeight: '1.6',
              margin: '0',
              fontWeight: '300'
            }}>
              Create your account to get started
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleRegister} noValidate>
            <div style={{ marginBottom: '20px', textAlign: 'left' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#7b1fa2',
                fontWeight: '500',
                fontSize: '0.95rem'
              }}>
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '1px solid rgba(156, 39, 176, 0.2)',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.8)',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid #ab47bc';
                  e.target.style.background = 'rgba(255, 255, 255, 1)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(171, 71, 188, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(156, 39, 176, 0.2)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'left' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#7b1fa2',
                fontWeight: '500',
                fontSize: '0.95rem'
              }}>
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '1px solid rgba(156, 39, 176, 0.2)',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.8)',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid #ab47bc';
                  e.target.style.background = 'rgba(255, 255, 255, 1)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(171, 71, 188, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(156, 39, 176, 0.2)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'left' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#7b1fa2',
                fontWeight: '500',
                fontSize: '0.95rem'
              }}>
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '1px solid rgba(156, 39, 176, 0.2)',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.8)',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid #ab47bc';
                  e.target.style.background = 'rgba(255, 255, 255, 1)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(171, 71, 188, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(156, 39, 176, 0.2)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ marginBottom: '30px', textAlign: 'left' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#7b1fa2',
                fontWeight: '500',
                fontSize: '0.95rem'
              }}>
                Role
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '1px solid rgba(156, 39, 176, 0.2)',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.8)',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  appearance: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid #ab47bc';
                  e.target.style.background = 'rgba(255, 255, 255, 1)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(171, 71, 188, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(156, 39, 176, 0.2)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <option value="">Select Role</option>
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="prl">Principal Lecturer</option>
                <option value="pl">Program Leader</option>
              </select>
            </div>

            {error && (
              <div style={{
                background: 'rgba(244, 67, 54, 0.1)',
                border: '1px solid rgba(244, 67, 54, 0.3)',
                color: '#d32f2f',
                padding: '12px 16px',
                borderRadius: '12px',
                marginBottom: '20px',
                fontSize: '0.9rem'
              }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{
                background: 'rgba(76, 175, 80, 0.1)',
                border: '1px solid rgba(76, 175, 80, 0.3)',
                color: '#388e3c',
                padding: '12px 16px',
                borderRadius: '12px',
                marginBottom: '20px',
                fontSize: '0.9rem'
              }}>
                {success}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                fontSize: '1.1rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 12px 30px rgba(171, 71, 188, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            >
              {loading ? (
                <>
                  <div className="loading-spinner" style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Creating Account...
                </>
              ) : (
                <>
                 
                  Create Account
                </>
              )}
            </button>
          </form>

          <div style={{
            marginTop: '30px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(156, 39, 176, 0.1)'
          }}>
            <p style={{ 
              margin: '0', 
              color: '#666',
              fontSize: '0.9rem'
            }}>
              Already have an account?{' '}
              <Link to="/login" style={{
                color: '#ab47bc',
                fontWeight: '500',
                textDecoration: 'none'
              }}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default RegisterPage;