import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { plAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/dashboard.css';

function PLCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCourses: 0,
    activeCourses: 0,
    totalStudents: 0,
    averageRating: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCourses() {
      try {
        setLoading(true);
        const data = await plAPI.getCourses();
        setCourses(data.courses || []);
        
        // Calculate stats from courses data
        const total = data.courses?.length || 0;
        const active = data.courses?.filter(c => c.status === 'Active').length || 0;
        const totalStudents = data.courses?.reduce((sum, course) => sum + (course.studentsEnrolled || 0), 0) || 0;
        const avgRating = data.courses?.reduce((sum, course) => sum + (course.rating || 0), 0) / total || 0;
        
        setStats({
          totalCourses: total,
          activeCourses: active,
          totalStudents: totalStudents,
          averageRating: avgRating.toFixed(1)
        });
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchCourses();
  }, []);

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
    padding: '10px 20px',
    background: 'rgba(123, 31, 162, 0.1)',
    color: '#7b1fa2',
    border: '1px solid #7b1fa2',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
  };

  const statusStyle = (status) => ({
    padding: '4px 12px',
    background: status === 'Active' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
    color: status === 'Active' ? '#4caf50' : '#f44336',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    display: 'inline-block'
  });

  if (loading) {
    return <LoadingSpinner />;
  }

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
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem', fontWeight: '700' }}>
            Program Courses Management
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.1rem' }}>
            Comprehensive overview and management of all program courses
          </p>
        </div>
        <button
          onClick={() => navigate('/pl')}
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

      {/* Statistics Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Courses</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.totalCourses}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Across all programs</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Active Courses</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.activeCourses}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Currently running</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Students</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.totalStudents}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Enrolled across programs</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Avg Rating</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.averageRating}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Program average</p>
        </div>
      </div>

      {/* Courses Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px',
        marginBottom: '40px'
      }}>
        {courses.map(course => (
          <div 
            key={course.id} 
            style={{
              ...cardStyle,
              borderLeft: `6px solid #7b1fa2`,
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
          >
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    color: '#7b1fa2', 
                    margin: '0 0 8px 0', 
                    fontSize: '1.4rem',
                    fontWeight: '700'
                  }}>
                    {course.courseCode || course.course}
                  </h3>
                  <p style={{ 
                    color: '#666', 
                    margin: '0 0 12px 0', 
                    fontSize: '1.1rem',
                    fontWeight: '600'
                  }}>
                    {course.courseName || course.course}
                  </p>
                </div>
                <span style={statusStyle(course.status || 'Active')}>
                  {course.status || 'Active'}
                </span>
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '15px',
                marginBottom: '20px'
              }}>
                <div>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '5px' }}>
                    Lecturer
                  </div>
                  <div style={{ color: '#666', fontSize: '1rem' }}>
                    {course.assignedTo || 'Not Assigned'}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '5px' }}>
                    Students
                  </div>
                  <div style={{ color: '#666', fontSize: '1rem' }}>
                    {course.studentsEnrolled || '0'} enrolled
                  </div>
                </div>
                <div>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '5px' }}>
                    Credits
                  </div>
                  <div style={{ color: '#666', fontSize: '1rem' }}>
                    {course.credits || '3'} credits
                  </div>
                </div>
                <div>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '5px' }}>
                    Rating
                  </div>
                  <div style={{ color: '#666', fontSize: '1rem' }}>
                    {course.rating ? `${course.rating}/5` : 'No ratings'}
                  </div>
                </div>
              </div>

              {course.description && (
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                    Description
                  </div>
                  <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5', margin: 0 }}>
                    {course.description}
                  </p>
                </div>
              )}

              {course.schedule && (
                <div>
                  <div style={{ color: '#7b1fa2', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                    Schedule
                  </div>
                  <div style={{ color: '#666', fontSize: '0.95rem' }}>
                    {course.schedule}
                  </div>
                </div>
              )}
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              marginTop: 'auto',
              paddingTop: '20px',
              borderTop: '1px solid rgba(123, 31, 162, 0.1)'
            }}>
              <button
                style={buttonStyle}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(123, 31, 162, 0.2)';
                  e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(123, 31, 162, 0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                View Details
              </button>
              <button
                style={{
                  ...buttonStyle,
                  background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                  color: 'white',
                  border: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-1px)';
                  e.target.style.boxShadow = '0 4px 15px rgba(123, 31, 162, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Manage Course
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {courses.length === 0 && (
        <div style={cardStyle}>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h3 style={{ color: '#7b1fa2', marginBottom: '15px' }}>No Courses Available</h3>
            <p style={{ color: '#666', marginBottom: '25px' }}>
              There are currently no courses assigned to your program.
            </p>
            <button
              style={{
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Add New Course
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PLCoursesPage;