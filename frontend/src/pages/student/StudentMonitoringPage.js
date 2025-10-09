import { useEffect, useState } from "react";

function StudentMonitoringPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate API call with sample data
    setTimeout(() => {
      const sampleData = [
        {
          id: 1,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          week: 12,
          topic: "Object-Oriented Programming Concepts",
          attendance: "Present",
          date: "2025-05-10",
          time: "10:00 AM",
          venue: "ICT Lab A",
          lecturer: "Dr. Bhila",
          status: "completed"
        },
        {
          id: 2,
          course: "MATH202 - Calculus II",
          course_code: "MATH202",
          week: 11,
          topic: "Integration Techniques",
          attendance: "Present",
          date: "2025-01-18",
          time: "2:00 PM",
          venue: "Lecture Hall B",
          lecturer: "Ms. Mathe",
          status: "completed"
        },
        {
          id: 3,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          week: 13,
          topic: "Inheritance and Polymorphism",
          attendance: "Upcoming",
          date: "2025-05-25",
          time: "10:00 AM",
          venue: "ICT Lab A",
          lecturer: "Mr. Mofolo",
          status: "upcoming"
        },
        {
          id: 4,
          course: "GS101 - General Studies",
          course_code: "GS101",
          week: 12,
          topic: "Academic Writing Skills",
          attendance: "Absent",
          date: "2025-01-19",
          time: "9:00 AM",
          venue: "Room 101",
          lecturer: "Dr. Tshepo",
          status: "completed"
        }
      ];
      setRecords(sampleData);
      setLoading(false);
    }, 1000);
  }, []);

  // Get unique courses for filter
  const courses = ['all', ...new Set(records.map(record => record.course))];

  // Filter records based on selection and search
  const filteredRecords = records.filter(record => {
    const matchesCourse = selectedCourse === 'all' || record.course === selectedCourse;
    const matchesSearch = record.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.lecturer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCourse && matchesSearch;
  });

  // Calculate statistics
  const stats = {
    totalClasses: records.filter(r => r.status === 'completed').length,
    attendedClasses: records.filter(r => r.attendance === 'Present').length,
    attendanceRate: records.filter(r => r.status === 'completed').length > 0 
      ? Math.round((records.filter(r => r.attendance === 'Present').length / records.filter(r => r.status === 'completed').length) * 100)
      : 0,
    upcomingClasses: records.filter(r => r.status === 'upcoming').length
  };

  const getAttendanceColor = (attendance) => {
    switch(attendance) {
      case 'Present': return '#28a745';
      case 'Absent': return '#dc3545';
      case 'Upcoming': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const getStatusIcon = (attendance) => {
    switch(attendance) {
      case 'Present': return '✅';
      case 'Absent': return '❌';
      case 'Upcoming': return '⏰';
      default: return '📝';
    }
  };

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '60px 20px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        backdropFilter: 'blur(20px)',
        margin: '20px 0'
      }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p style={{ marginTop: '15px', color: '#666', fontSize: '16px' }}>Loading your academic records...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '32px',
        padding: '30px',
        boxShadow: `
          0 25px 50px rgba(156, 39, 176, 0.1),
          0 15px 35px rgba(156, 39, 176, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.6)
        `,
        marginBottom: '25px'
      }}>
        <h2 style={{ 
          color: '#7b1fa2', 
          margin: '0 0 10px 0',
          fontSize: '2.2rem',
          fontWeight: '700'
        }}>Academic Monitoring</h2>
        <p style={{ 
          margin: 0, 
          color: '#666',
          fontSize: '1.1rem',
          opacity: 0.9
        }}>Track your lecture attendance and academic progress</p>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '25px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: `
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `,
          textAlign: 'center',
          borderLeft: '4px solid #7b1fa2'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📚</div>
          <h3 style={{ color: '#7b1fa2', margin: '0 0 8px 0', fontSize: '1.1rem' }}>Total Classes</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>{stats.totalClasses}</p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: `
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `,
          textAlign: 'center',
          borderLeft: '4px solid #28a745'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>✅</div>
          <h3 style={{ color: '#28a745', margin: '0 0 8px 0', fontSize: '1.1rem' }}>Attendance Rate</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#28a745' }}>{stats.attendanceRate}%</p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: `
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `,
          textAlign: 'center',
          borderLeft: '4px solid #ffc107'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⏰</div>
          <h3 style={{ color: '#ffc107', margin: '0 0 8px 0', fontSize: '1.1rem' }}>Upcoming</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#ffc107' }}>{stats.upcomingClasses}</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        padding: '25px',
        boxShadow: `
          0 15px 35px rgba(156, 39, 176, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.6)
        `,
        marginBottom: '25px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          alignItems: 'end'
        }}>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#7b1fa2'
            }}>Filter by Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e9ecef',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {courses.map(course => (
                <option key={course} value={course}>
                  {course === 'all' ? 'All Courses' : course}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#7b1fa2'
            }}>Search Lectures</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by course, topic, or lecturer..."
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e9ecef',
                borderRadius: '12px',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Records List */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          padding: '0 10px'
        }}>
          <h3 style={{ color: '#7b1fa2', margin: 0 }}>Lecture Records</h3>
          <span style={{ color: '#666', fontSize: '14px' }}>
            Showing {filteredRecords.length} of {records.length} records
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '20px',
            padding: '60px 30px',
            textAlign: 'center',
            boxShadow: `
              0 15px 35px rgba(156, 39, 176, 0.08),
              inset 0 1px 0 rgba(255, 255, 255, 0.6)
            `
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px', opacity: 0.5 }}>🔍</div>
            <h4 style={{ color: '#666', marginBottom: '10px' }}>No records found</h4>
            <p style={{ color: '#999', margin: 0 }}>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {filteredRecords.map(record => (
              <div key={record.id} style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '20px',
                padding: '25px',
                boxShadow: `
                  0 15px 35px rgba(156, 39, 176, 0.08),
                  inset 0 1px 0 rgba(255, 255, 255, 0.6)
                `,
                borderLeft: `4px solid ${getAttendanceColor(record.attendance)}`,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '20px',
                  alignItems: 'start'
                }}>
                  {/* Status Icon */}
                  <div style={{
                    fontSize: '2.5rem',
                    opacity: 0.8
                  }}>
                    {getStatusIcon(record.attendance)}
                  </div>

                  {/* Course Details */}
                  <div>
                    <h4 style={{
                      margin: '0 0 8px 0',
                      color: '#7b1fa2',
                      fontSize: '1.3rem'
                    }}>
                      {record.course}
                    </h4>
                    <p style={{
                      margin: '4px 0',
                      color: '#666',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {record.topic}
                    </p>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '10px',
                      marginTop: '12px'
                    }}>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Lecturer:</strong> {record.lecturer}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Week:</strong> {record.week}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Date:</strong> {new Date(record.date).toLocaleDateString()}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Time:</strong> {record.time}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Venue:</strong> {record.venue}
                      </span>
                    </div>
                  </div>

                  {/* Attendance Badge */}
                  <div style={{
                    background: getAttendanceColor(record.attendance),
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    textAlign: 'center',
                    minWidth: '100px'
                  }}>
                    {record.attendance}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentMonitoringPage;