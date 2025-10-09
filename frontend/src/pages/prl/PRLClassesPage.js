import React from 'react';
import { useNavigate } from 'react-router-dom';

function PRLClasses() {
  const navigate = useNavigate();

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '32px',
    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.08), 0 4px 12px rgba(123, 31, 162, 0.06)',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
      padding: '40px 25px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        ...cardStyle,
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem', fontWeight: '700' }}>
            Class Management
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.1rem' }}>
            Manage class schedules, activities, and oversight
          </p>
        </div>
        <button
          onClick={() => navigate('/prl')}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
          }}
        >
          Back to Dashboard
        </button>
      </div>

      <div style={cardStyle}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '20px' }}>Active Classes</h3>
        <p style={{ color: '#666' }}>Class management interface will be implemented here with scheduling and monitoring features.</p>
      </div>
    </div>
  );
}

export default PRLClasses;