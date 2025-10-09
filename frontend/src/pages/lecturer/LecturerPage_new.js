import React from 'react';
import { useNavigate } from 'react-router-dom';

function LecturerPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Navigation functions
  const navigateToReports = () => navigate('/lecturer/reports');
  const navigateToMonitoring = () => navigate('/lecturer/monitoring');
  const navigateToRating = () => navigate('/lecturer/rating');
  const navigateToClasses = () => navigate('/lecturer/classes');

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '28px',
    boxShadow: `
      0 10px 30px rgba(123, 31, 162, 0.08),
      0 4px 12px rgba(123, 31, 162, 0.06)
    `,
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
  };

  const buttonStyle = {
    padding: '12px 18px',
    background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
        padding: '40px 25px',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#333',
      }}
    >
      {/* Header - EXACTLY LIKE STUDENT PAGE */}
      <div
        style={{
          ...cardStyle,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '35px 40px',
          borderRadius: '32px',
        }}
      >
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem', fontWeight: '700' }}>
            Lecturer Dashboard
          </h1>
          <p style={{ color: '#555', margin: '8px 0 0 0', fontSize: '1.1rem' }}>
            Welcome back, {user?.name || 'Lecturer'} 
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            ...buttonStyle,
            padding: '12px 24px',
            fontSize: '1rem',
            boxShadow: '0 6px 15px rgba(171, 71, 188, 0.2)',
          }}
          onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
          onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
        >
          Logout
        </button>
      </div>

      {/* Dashboard Grid - EXACTLY LIKE STUDENT PAGE LAYOUT */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
          marginTop: '30px',
        }}
      >
        {/* My Courses - SAME STRUCTURE AS STUDENT PAGE */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>My Courses</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ padding: '14px', background: '#e3f2fd', borderRadius: '12px' }}>
              <strong>CS101 - Introduction to Programming</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Class A • Mon/Wed 10:00 AM • 45 Students</div>
            </div>
            <div style={{ padding: '14px', background: '#f3e5f5', borderRadius: '12px' }}>
              <strong>MATH202 - Calculus II</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Class B • Tue/Thu 2:00 PM • 38 Students</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <strong>DS301 - Data Structures</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Class C • Fri 9:00 AM • 42 Students</div>
            </div>
          </div>
        </div>

        {/* Upcoming Classes - SAME STRUCTURE AS STUDENT'S UPCOMING DEADLINES */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Upcoming Classes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ padding: '14px', background: '#fff3e0', borderRadius: '12px' }}>
              <strong>CS101 Lecture</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Today • 10:00 AM - 11:30 AM</div>
              <div style={{ fontSize: '0.85rem', color: '#e65100', fontWeight: '600' }}>Report due after class</div>
            </div>
            <div style={{ padding: '14px', background: '#ede7f6', borderRadius: '12px' }}>
              <strong>MATH202 Tutorial</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Tomorrow • 2:00 PM - 3:30 PM</div>
              <div style={{ fontSize: '0.85rem', color: '#7b1fa2', fontWeight: '600' }}>Prepare problem sets</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <strong>DS301 Lab Session</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Friday • 9:00 AM - 12:00 PM</div>
              <div style={{ fontSize: '0.85rem', color: '#2e7d32', fontWeight: '600' }}>Lab exercises ready</div>
            </div>
          </div>
        </div>

        {/* Teaching Tools - SAME STRUCTURE AS STUDENT'S QUICK ACTIONS */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Teaching Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={navigateToClasses} 
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
            >
              Class Management
            </button>
            <button 
              onClick={navigateToReports} 
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
            >
              Report Management
            </button>
            <button 
              onClick={navigateToMonitoring} 
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
            >
              Monitoring Dashboard
            </button>
          </div>
        </div>

        {/* Lecturer Tools - SAME STRUCTURE AS STUDENT'S ACADEMIC TOOLS */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Lecturer Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={navigateToRating} 
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
            >
              Feedback & Ratings
            </button>
          </div>

          {/* Quick Stats - EXACTLY LIKE STUDENT PAGE */}
          <div style={{
            marginTop: '22px',
            padding: '15px',
            background: 'rgba(248,249,250,0.9)',
            borderRadius: '12px',
            border: '1px solid rgba(233,236,239,0.8)',
          }}>
            <h4 style={{ color: '#7b1fa2', margin: '0 0 10px 0', fontSize: '1rem' }}>Quick Stats</h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              fontSize: '0.9rem',
            }}>
              <div>
                <div style={{ color: '#666' }}>Reports Submitted</div>
                <div style={{ color: '#7b1fa2', fontWeight: '600' }}>24</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Avg Attendance</div>
                <div style={{ color: '#1976d2', fontWeight: '600' }}>87%</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Total Students</div>
                <div style={{ color: '#2e7d32', fontWeight: '600' }}>125</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Course Rating</div>
                <div style={{ color: '#f57c00', fontWeight: '600' }}>4.6</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity - EXACTLY LIKE STUDENT PAGE (3 ITEMS) */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Recent Activity</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '15px',
          }}>
            <div style={{ padding: '14px', background: '#ede7f6', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#7b1fa2' }}>Report Submitted</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>CS101 - Week 8 Lecture</div>
              <div style={{ fontSize: '0.8rem', color: '#28a745' }}>Submitted Jan 22</div>
            </div>
            <div style={{ padding: '14px', background: '#e3f2fd', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#1976d2' }}>High Attendance</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>MATH202 Tutorial - 95% present</div>
              <div style={{ fontSize: '0.8rem', color: '#28a745' }}>Excellent turnout</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#2e7d32' }}>Student Feedback</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>DS301 Lab Session</div>
              <div style={{ fontSize: '0.8rem', color: '#ff9800' }}>4.8/5 Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LecturerPage;