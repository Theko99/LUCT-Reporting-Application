import React from 'react';
import { useNavigate } from 'react-router-dom';

function PRLPage_new() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '32px',
    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.08), 0 4px 12px rgba(123, 31, 162, 0.06)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
  };

  const buttonStyle = {
    padding: '14px 28px',
    background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  };

  const featureCards = [
    {
      title: "Courses",
      description: "View all courses & lectures under your stream",
      buttonText: "View Courses & Lectures",
      navigateTo: "/prl/courses",
      stats: "12 Courses"
    },
    {
      title: "Reports", 
      description: "View lecture reports & provide academic feedback",
      buttonText: "View Reports & Add Feedback",
      navigateTo: "/prl/reports",
      stats: "24 Pending"
    },
    {
      title: "Monitoring",
      description: "Monitor academic performance and attendance",
      buttonText: "View Monitoring",
      navigateTo: "/prl/monitoring", 
      stats: "95% Average"
    },
    {
      title: "Rating",
      description: "Review student ratings and feedback analysis",
      buttonText: "View Ratings", 
      navigateTo: "/prl/rating",
      stats: "4.3/5 Rating"
    },
    {
      title: "Classes",
      description: "Manage and oversee class schedules and activities",
      buttonText: "View Classes",
      navigateTo: "/prl/classes",
      stats: "8 Active"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
      padding: '40px 25px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Header */}
      <div style={{
        ...cardStyle,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '40px 45px',
        marginBottom: '40px',
        borderRadius: '32px',
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.8rem', fontWeight: '700' }}>
            Principal Lecturer Dashboard
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.2rem' }}>
            Welcome, {user?.name || 'Principal Lecturer'} - Academic Leadership & Quality Assurance
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            ...buttonStyle,
            padding: '14px 32px',
            fontSize: '1.1rem',
            boxShadow: '0 6px 20px rgba(171, 71, 188, 0.25)',
          }}
          onMouseEnter={(e) => (e.target.style.transform = 'translateY(-2px)')}
          onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
        >
          Logout
        </button>
      </div>

      {/* Quick Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Courses</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>12</p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Under supervision</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Pending Reviews</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>8</p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Reports awaiting feedback</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Avg Rating</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>4.3</p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Department average</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Active Classes</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>24</p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Currently running</p>
        </div>
      </div>

      {/* Main Features Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
        gap: '30px',
        marginBottom: '40px'
      }}>
        {featureCards.map((feature, index) => (
          <div 
            key={index}
            style={{
              ...cardStyle,
              borderLeft: `6px solid #7b1fa2`,
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
          >
            <div style={{ marginBottom: '25px' }}>
              <h3 style={{ 
                color: '#7b1fa2', 
                margin: '0 0 12px 0', 
                fontSize: '1.6rem',
                fontWeight: '700'
              }}>
                {feature.title}
              </h3>
              <p style={{ 
                color: '#666', 
                margin: '0 0 20px 0', 
                fontSize: '1.1rem',
                lineHeight: '1.5'
              }}>
                {feature.description}
              </p>
              <div style={{
                padding: '10px 16px',
                background: 'rgba(123, 31, 162, 0.1)',
                color: '#7b1fa2',
                borderRadius: '12px',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'inline-block'
              }}>
                {feature.stats}
              </div>
            </div>
            
            <div style={{ marginTop: 'auto' }}>
              <button
                onClick={() => navigate(feature.navigateTo)}
                style={{
                  ...buttonStyle,
                  width: '100%',
                  padding: '16px 24px',
                  fontSize: '1.1rem'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(123, 31, 162, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {feature.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div style={cardStyle}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.8rem' }}>
          Recent Academic Activity
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          <div style={{
            padding: '20px',
            background: 'rgba(248, 249, 250, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(233, 236, 239, 0.6)'
          }}>
            <div style={{ fontWeight: '600', color: '#7b1fa2', marginBottom: '8px' }}>
              Report Reviewed
            </div>
            <div style={{ fontSize: '0.95rem', color: '#555' }}>
              CS101 - Week 9 Lecture Report
            </div>
            <div style={{ fontSize: '0.85rem', color: '#7b1fa2', marginTop: '8px', fontWeight: '600' }}>
              Feedback provided • Today
            </div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'rgba(248, 249, 250, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(233, 236, 239, 0.6)'
          }}>
            <div style={{ fontWeight: '600', color: '#7b1fa2', marginBottom: '8px' }}>
              Course Updated
            </div>
            <div style={{ fontSize: '0.95rem', color: '#555' }}>
              MATH202 Curriculum Review
            </div>
            <div style={{ fontSize: '0.85rem', color: '#7b1fa2', marginTop: '8px', fontWeight: '600' }}>
              Completed • 2 hours ago
            </div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'rgba(248, 249, 250, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(233, 236, 239, 0.6)'
          }}>
            <div style={{ fontWeight: '600', color: '#7b1fa2', marginBottom: '8px' }}>
              Monitoring Check
            </div>
            <div style={{ fontSize: '0.95rem', color: '#555' }}>
              DS301 Class Performance
            </div>
            <div style={{ fontSize: '0.85rem', color: '#7b1fa2', marginTop: '8px', fontWeight: '600' }}>
              Reviewed • Yesterday
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PRLPage_new;