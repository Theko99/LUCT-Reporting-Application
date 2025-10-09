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
      description: "Manage and oversee all program courses",
      buttonText: "Manage Courses",
      navigateTo: "/pl/courses",
      stats: "24 Courses",
   
    },
    {
      title: "Reports", 
      description: "Review comprehensive program reports and analytics",
      buttonText: "View Reports",
      navigateTo: "/pl/reports",
      stats: "18 Pending",

    },
    {
      title: "Monitoring",
      description: "Monitor program performance and academic metrics",
      buttonText: "View Analytics",
      navigateTo: "/pl/monitoring", 
      stats: "92% Average",
 
    },
    {
      title: "Classes",
      description: "Manage class schedules and student allocations",
      buttonText: "Manage Classes", 
      navigateTo: "/pl/classes",
      stats: "36 Active",

    },
    {
      title: "Lectures",
      description: "Oversee lecture scheduling and faculty assignments",
      buttonText: "Schedule Lectures",
      navigateTo: "/pl/lectures",
      stats: "45 Weekly",
      icon: "🎓"
    },
    {
      title: "Rating",
      description: "Analyze student ratings and feedback trends",
      buttonText: "View Ratings",
      navigateTo: "/pl/rating",
      stats: "4.2/5 Avg",
    
    }
  ];

  const quickStats = [
    { label: "Total Courses", value: "24", color: "#7b1fa2" },
    { label: "Active Lecturers", value: "36", color: "#ab47bc" },
    { label: "Total Students", value: "135", color: "#7b1fa2" },
    { label: "Program Rating", value: "4.2", color: "#ab47bc" }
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
            Program Leader Dashboard
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.2rem' }}>
            Welcome, {user?.name || 'Program Leader'} - Strategic Oversight & Program Management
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
        {quickStats.map((stat, index) => (
          <div key={index} style={cardStyle}>
            <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>
              {stat.label}
            </h3>
            <p style={{ 
              fontSize: '2.5rem', 
              fontWeight: 'bold', 
              margin: 0, 
              color: stat.color,
              background: 'linear-gradient(135deg, #7b1fa2 0%, #ab47bc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {stat.value}
            </p>
            <p style={{ margin: '10px 0 0 0', color: '#666' }}>
              Across all programs
            </p>
          </div>
        ))}
      </div>

      {/* Program Streams Overview */}
      <div style={{
        ...cardStyle,
        marginBottom: '40px'
      }}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.8rem' }}>
          Program Streams Overview
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {[
            {
              name: "Computer Science",
              students: "45 Students",
              courses: "8 Courses", 
              lecturers: "12 Lecturers",
              color: "rgba(123, 31, 162, 0.1)"
            },
            {
              name: "Information Systems",
              students: "38 Students",
              courses: "6 Courses",
              lecturers: "9 Lecturers",
              color: "rgba(171, 71, 188, 0.1)"
            },
            {
              name: "Software Engineering", 
              students: "52 Students",
              courses: "10 Courses",
              lecturers: "15 Lecturers",
              color: "rgba(156, 39, 176, 0.1)"
            }
          ].map((stream, index) => (
            <div 
              key={index}
              style={{
                padding: '25px',
                background: stream.color,
                borderRadius: '20px',
                border: '1px solid rgba(123, 31, 162, 0.2)',
              }}
            >
              <h4 style={{ color: '#7b1fa2', margin: '0 0 15px 0', fontSize: '1.3rem' }}>
                {stream.name}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ color: '#666', fontSize: '1rem' }}>{stream.students}</div>
                <div style={{ color: '#666', fontSize: '1rem' }}>{stream.courses}</div>
                <div style={{ color: '#666', fontSize: '1rem' }}>{stream.lecturers}</div>
              </div>
            </div>
          ))}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <span style={{ fontSize: '2rem' }}>{feature.icon}</span>
                <h3 style={{ 
                  color: '#7b1fa2', 
                  margin: 0, 
                  fontSize: '1.6rem',
                  fontWeight: '700'
                }}>
                  {feature.title}
                </h3>
              </div>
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

      {/* Recent Activity & Pending Tasks */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px',
        marginBottom: '40px'
      }}>
        {/* Pending Tasks */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.8rem' }}>
            Pending Tasks
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              {
                title: "Course Assignment Review",
                description: "3 new course assignments pending approval",
                due: "2 days",
                priority: "high",
              
              },
              {
                title: "Lecturer Performance Review",
                description: "Q4 performance reports due",
                due: "5 days", 
                priority: "medium",
               
              },
              {
                title: "Student Feedback Analysis",
                description: "Semester feedback compilation",
                due: "10 days",
                priority: "low", 
               
              }
            ].map((task, index) => (
              <div 
                key={index}
                style={{
                  padding: '20px',
                  background: 'rgba(248, 249, 250, 0.8)',
                  borderRadius: '16px',
                  border: '1px solid rgba(233, 236, 239, 0.6)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '15px'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{task.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#7b1fa2', marginBottom: '5px' }}>
                    {task.title}
                  </div>
                  <div style={{ fontSize: '0.95rem', color: '#555', marginBottom: '8px' }}>
                    {task.description}
                  </div>
                  <div style={{ 
                    fontSize: '0.85rem', 
                    color: task.priority === 'high' ? '#e53935' : task.priority === 'medium' ? '#fb8c00' : '#7b1fa2',
                    fontWeight: '600'
                  }}>
                    Due in {task.due}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.8rem' }}>
            Recent Activity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              {
                action: "New Course Added",
                details: "Advanced Database Systems",
                status: "Completed",
                time: "2 hours ago",
            
              },
              {
                action: "Lecturer Assigned", 
                details: "Dr. Smith → CS301",
                status: "Completed",
                time: "1 day ago",
                
              },
              {
                action: "Report Submitted",
                details: "Q4 Performance Report", 
                status: "Pending Review",
                time: "2 days ago",
      
              },
              {
                action: "Student Feedback",
                details: "Web Development Course",
                status: "4.8/5 Rating", 
                time: "3 days ago",
               
              }
            ].map((activity, index) => (
              <div 
                key={index}
                style={{
                  padding: '20px',
                  background: 'rgba(248, 249, 250, 0.8)',
                  borderRadius: '16px',
                  border: '1px solid rgba(233, 236, 239, 0.6)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '15px'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{activity.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#7b1fa2', marginBottom: '5px' }}>
                    {activity.action}
                  </div>
                  <div style={{ fontSize: '0.95rem', color: '#555', marginBottom: '8px' }}>
                    {activity.details}
                  </div>
                  <div style={{ 
                    fontSize: '0.85rem', 
                    color: '#7b1fa2',
                    fontWeight: '600'
                  }}>
                    {activity.status} • {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PLPage;