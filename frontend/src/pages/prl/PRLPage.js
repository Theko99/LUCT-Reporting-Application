// src/pages/prl/PRLPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function PRLPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #e1bee7 100%)',
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '32px',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: `
          0 25px 50px rgba(156, 39, 176, 0.1),
          0 15px 35px rgba(156, 39, 176, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.6)
        `,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem' }}>
            Principal Lecturer Dashboard
          </h1>
          <p style={{ color: '#666', margin: '10px 0 0 0' }}>
            Welcome, {user?.name || 'Principal Lecturer'} - Academic Leadership
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Logout
        </button>
      </div>

      {/* Dashboard Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px'
      }}>
        {/* Academic Overview */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '32px',
          padding: '25px',
          boxShadow: `
            0 25px 50px rgba(156, 39, 176, 0.1),
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px' }}>Academic Overview</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Faculty Programs:</span>
              <strong>6</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Teaching Staff:</span>
              <strong>45</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Student Enrollment:</span>
              <strong>1,234</strong>
            </div>
          </div>
        </div>

        {/* Quality Assurance */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '32px',
          padding: '25px',
          boxShadow: `
            0 25px 50px rgba(156, 39, 176, 0.1),
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px' }}>Quality Assurance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{
              padding: '15px',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)'
            }}>
              <strong>Curriculum Review Meeting</strong>
              <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '5px' }}>
                Scheduled: Feb 1, 2024
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)'
            }}>
              <strong>Faculty Performance Reports</strong>
              <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '5px' }}>
                Due: Jan 30, 2024
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Tools */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '32px',
          padding: '25px',
          boxShadow: `
            0 25px 50px rgba(156, 39, 176, 0.1),
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px' }}>Leadership Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button style={{
              padding: '12px',
              background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              Faculty Analytics
            </button>
            <button style={{
              padding: '12px',
              background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              Strategic Planning
            </button>
            <button style={{
              padding: '12px',
              background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              Academic Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PRLPage;