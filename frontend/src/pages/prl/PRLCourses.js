import React from 'react';
import { useNavigate } from 'react-router-dom';

function PRLCourses() {
  const navigate = useNavigate();

  const courses = [
    { id: 1, code: 'CS101', name: 'Introduction to Programming', lectures: 24, status: 'Active' },
    { id: 2, code: 'MATH202', name: 'Advanced Calculus', lectures: 18, status: 'Active' },
    { id: 3, code: 'DS301', name: 'Data Structures', lectures: 20, status: 'Active' },
    { id: 4, code: 'SE401', name: 'Software Engineering', lectures: 22, status: 'Active' },
  ];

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
            Courses & Lectures
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.1rem' }}>
            Manage and monitor all courses under your supervision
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

      <div style={{
        display: 'grid',
        gap: '20px'
      }}>
        {courses.map(course => (
          <div key={course.id} style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: '#7b1fa2', margin: '0 0 8px 0' }}>{course.code} - {course.name}</h3>
                <p style={{ color: '#666', margin: 0 }}>{course.lectures} lectures • {course.status}</p>
              </div>
              <button
                style={{
                  padding: '10px 20px',
                  background: 'rgba(123, 31, 162, 0.1)',
                  color: '#7b1fa2',
                  border: '1px solid #7b1fa2',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: '600',
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PRLCourses;