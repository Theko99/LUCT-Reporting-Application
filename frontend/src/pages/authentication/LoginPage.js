import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  // Enhanced login handler with proper token handling
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('🔐 Starting login process...');
      
      const result = await login({ email, password });
      console.log('📡 Login result:', result);

      if (result.success) {
        // ENHANCED: Multiple token verification methods
        const tokenFromUser = result.user?.token;
        const tokenFromStorage = localStorage.getItem('token');
        const userFromStorage = localStorage.getItem('user');
        
        console.log('🔑 Token from user object:', !!tokenFromUser);
        console.log('🔑 Token from localStorage:', !!tokenFromStorage);
        console.log('👤 User from localStorage:', !!userFromStorage);
        
        // Final token verification
        const finalToken = tokenFromStorage || tokenFromUser;
        console.log('✅ Final token available:', !!finalToken);
        
        if (!finalToken) {
          console.error('🚨 CRITICAL: No token found after login!');
          setError('Authentication error: No token received');
          setLoading(false);
          return;
        }

        setError('');
        setLoading(false);

        // Call your existing callback
        if (onLoginSuccess) onLoginSuccess(result.user.role);

        console.log('🎉 Login successful, redirecting...');
        console.log('👤 User role:', result.user.role);
        
        // Redirect based on role
        const roleRoutes = {
          'student': '/student',
          'lecturer': '/lecturer', 
          'principal_lecturer': '/prl',
          'program_leader': '/pl'
        };
        
        const redirectTo = roleRoutes[result.user.role] || '/';
        console.log('📍 Redirecting to:', redirectTo);
        
        // Use window.location.href for reliable redirect
        console.log('🚀 Using window.location.href for redirect');
        setTimeout(() => {
          window.location.href = redirectTo;
        }, 100);
        
      } else {
        console.error('❌ Login failed:', result.error);
        setError(result.error || 'Login failed');
        setLoading(false);
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      setError('Login failed, please try again');
      setLoading(false);
    }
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
        maxWidth: '480px',
        width: '100%'
      }}>
        {/* Enhanced Debug Info */}
        {/* Debug panel removed as per user request */}
        {/* <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          border: '2px solid #7b1fa2',
          borderRadius: '12px',
          padding: '15px',
          marginBottom: '20px',
          fontSize: '0.9rem',
          color: '#7b1fa2'
        }}>
          <strong>🔧 Debug Panel</strong>
          <div>📍 Route: <code>{window.location.pathname}</code></div>
          <div>🔑 Token: <strong>{localStorage.getItem('token') ? '✅ EXISTS' : '❌ MISSING'}</strong></div>
          <div>👤 User: <strong>{localStorage.getItem('user') ? '✅ EXISTS' : '❌ MISSING'}</strong></div>
          <div style={{ marginTop: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button 
              onClick={checkCurrentRoute}
              style={{
                padding: '5px 10px',
                background: '#7b1fa2',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              Refresh Debug
            </button>
            <button 
              onClick={clearToken}
              style={{
                padding: '5px 10px',
                background: '#d32f2f',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              Clear All
            </button>
            <button 
              onClick={() => testNavigation('/lecturer')}
              style={{
                padding: '5px 10px',
                background: '#388e3c',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              Test Lecturer Nav
            </button>
          </div>
        </div> */}

        {/* Login Card - Rest of your existing UI remains the same */}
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
          `,
          marginBottom: '30px'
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
              🔐
            </div>
            <h1 style={{
              color: '#7b1fa2',
              fontSize: '2.5rem',
              fontWeight: '300',
              margin: '0 0 10px 0',
              letterSpacing: '-0.5px'
            }}>
              Welcome Back
            </h1>
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              lineHeight: '1.6',
              margin: '0',
              fontWeight: '300'
            }}>
              Sign in to your LUCT Reporting account
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} noValidate>
            <div style={{ marginBottom: '25px', textAlign: 'left' }}>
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
                placeholder="lecturer.tema@luct.ac.ls"
                value={email}
                onChange={e => setEmail(e.target.value)}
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

            <div style={{ marginBottom: '30px', textAlign: 'left' }}>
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
                placeholder="Enter any password (bypassed)"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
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
                  Signing In...
                </>
              ) : (
                <>
               
                  Sign In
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
              Don't have an account?{' '}
              <Link to="/register" style={{
                color: '#ab47bc',
                fontWeight: '500',
                textDecoration: 'none'
              }}>
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoginPage;