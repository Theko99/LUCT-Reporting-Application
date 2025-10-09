// src/pages/student/StudentPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function StudentPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Navigation handlers
  const navigateToMonitoring = () => navigate('/student/monitoring');
  const navigateToRating = () => navigate('/student/rating');
  const navigateToCourses = () => navigate('/student/course-materials');
  const navigateToAssignments = () => navigate('/student/assignments');
  const navigateToGrades = () => navigate('/student/grades');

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
      {/* Header */}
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
            Student Dashboard
          </h1>
          <p style={{ color: '#555', margin: '8px 0 0 0', fontSize: '1.1rem' }}>
            Welcome back, {user?.name || 'Student'} 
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

      {/* Dashboard Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
          marginTop: '30px',
        }}
      >
        {/* My Courses */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>My Courses</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ padding: '14px', background: '#e3f2fd', borderRadius: '12px' }}>
              <strong>CS101 - Introduction to Programming</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Dr. Smith • Mon/Wed 10:00 AM</div>
            </div>
            <div style={{ padding: '14px', background: '#f3e5f5', borderRadius: '12px' }}>
              <strong>MATH202 - Calculus II</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Prof. Johnson • Tue/Thu 2:00 PM</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <strong>GS101 - General Studies</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Dr. Brown • Fri 9:00 AM</div>
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Upcoming Deadlines</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ padding: '14px', background: '#fff3e0', borderRadius: '12px' }}>
              <strong>Programming Assignment 3</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Due: Jan 25, 2025 • CS101</div>
              <div style={{ fontSize: '0.85rem', color: '#e65100', fontWeight: '600' }}>2 days remaining</div>
            </div>
            <div style={{ padding: '14px', background: '#ede7f6', borderRadius: '12px' }}>
              <strong>Calculus Problem Set</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Due: Jan 28, 2025 • MATH202</div>
              <div style={{ fontSize: '0.85rem', color: '#7b1fa2', fontWeight: '600' }}>5 days remaining</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <strong>Research Paper Draft</strong>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Due: Feb 5, 2025 • GS101</div>
              <div style={{ fontSize: '0.85rem', color: '#2e7d32', fontWeight: '600' }}>13 days remaining</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={navigateToCourses} style={buttonStyle}>View Course Materials</button>
            <button onClick={navigateToAssignments} style={buttonStyle}>Submit Assignment</button>
            <button onClick={navigateToGrades} style={buttonStyle}>Check Grades</button>
          </div>
        </div>

        {/* Academic Tools */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Academic Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={navigateToMonitoring} style={buttonStyle}>Attendance Monitoring</button>
            <button onClick={navigateToRating} style={buttonStyle}>Rate Courses & Lectures</button>
          </div>

          {/* Quick Stats */}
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
                <div style={{ color: '#666' }}>Enrolled Courses</div>
                <div style={{ color: '#7b1fa2', fontWeight: '600' }}>3</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Pending Assignments</div>
                <div style={{ color: '#f57c00', fontWeight: '600' }}>2</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Avg Attendance</div>
                <div style={{ color: '#2e7d32', fontWeight: '600' }}>92%</div>
              </div>
              <div>
                <div style={{ color: '#666' }}>Upcoming Classes</div>
                <div style={{ color: '#1976d2', fontWeight: '600' }}>4</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '18px', fontSize: '1.3rem' }}>Recent Activity</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '15px',
          }}>
            <div style={{ padding: '14px', background: '#ede7f6', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#7b1fa2' }}>CS101 Lecture</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Mon, Jan 22 • 10:00 AM</div>
              <div style={{ fontSize: '0.8rem', color: '#28a745' }}>Attended</div>
            </div>
            <div style={{ padding: '14px', background: '#e3f2fd', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#1976d2' }}>Assignment Submitted</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Programming Assignment 2</div>
              <div style={{ fontSize: '0.8rem', color: '#28a745' }}>Submitted Jan 20</div>
            </div>
            <div style={{ padding: '14px', background: '#e8f5e9', borderRadius: '12px' }}>
              <div style={{ fontWeight: '600', color: '#2e7d32' }}>MATH202 Tutorial</div>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>Wed, Jan 24 • 2:00 PM</div>
              <div style={{ fontSize: '0.8rem', color: '#ff9800' }}>Upcoming</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentPage;
