import React from 'react';
import { useNavigate } from 'react-router-dom';

function PLPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Navigation functions
  const navigateToCourses = () => {
    navigate('/pl/courses');
  };

  const navigateToReports = () => {
    navigate('/pl/reports');
  };

  const navigateToMonitoring = () => {
    navigate('/pl/monitoring');
  };

  const navigateToClasses = () => {
    navigate('/pl/classes');
  };

  const navigateToLectures = () => {
    navigate('/pl/lectures');
  };

  const navigateToRating = () => {
    navigate('/pl/rating');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        boxShadow: '0 25px 50px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem' }}>
            Program Leader Dashboard
          </h1>
          <p style={{ color: '#666', margin: '10px 0 0 0' }}>
            Welcome, {user?.name || 'Program Leader'}
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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

      {/* Management Tools Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px'
      }}>
        {/* Courses Management */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Courses</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Add courses and assign lecture modules to lecturers
          </p>
          <button 
            onClick={navigateToCourses}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            Manage Courses
          </button>
        </div>

        {/* Reports */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Reports</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            View and analyze reports from Principal Lecturers
          </p>
          <button 
            onClick={navigateToReports}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            View Reports
          </button>
        </div>

        {/* Monitoring */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Monitoring</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Monitor faculty performance and analytics
          </p>
          <button 
            onClick={navigateToMonitoring}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            View Analytics
          </button>
        </div>

        {/* Classes */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Classes</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Manage class schedules and allocations
          </p>
          <button 
            onClick={navigateToClasses}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            Manage Classes
          </button>
        </div>

        {/* Lectures */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Lectures</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Schedule and manage lecture timetables
          </p>
          <button 
            onClick={navigateToLectures}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            Schedule Lectures
          </button>
        </div>

        {/* Rating */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>Rating</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            View course and lecturer ratings
          </p>
          <button 
            onClick={navigateToRating}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            View Ratings
          </button>
        </div>
      </div>
    </div>
  );
}

export default PLPage;