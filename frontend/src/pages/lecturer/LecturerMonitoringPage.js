import { useEffect, useState } from "react";

function LecturerMonitoringPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  // Mock data
  const mockClasses = [
    {
      id: 1,
      course: "CS101 - Introduction to Programming",
      course_code: "CS101",
      week: 12,
      topic: "Object-Oriented Programming Concepts",
      students: 35,
      total_students: 45,
      date: "2025-01-20",
      attendance_rate: 78,
      status: "completed"
    },
    {
      id: 2,
      course: "MATH202 - Calculus II",
      course_code: "MATH202",
      week: 11,
      topic: "Integration Techniques",
      students: 42,
      total_students: 50,
      date: "2025-01-18",
      attendance_rate: 84,
      status: "completed"
    },
    {
      id: 3,
      course: "CS101 - Introduction to Programming",
      course_code: "CS101",
      week: 13,
      topic: "Inheritance and Polymorphism",
      students: 0,
      total_students: 45,
      date: "2025-01-25",
      attendance_rate: 0,
      status: "upcoming"
    },
    {
      id: 4,
      course: "DS301 - Data Structures",
      course_code: "DS301",
      week: 10,
      topic: "Linked Lists and Algorithms",
      students: 38,
      total_students: 42,
      date: "2025-01-15",
      attendance_rate: 90,
      status: "completed"
    }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
          setClasses(mockClasses);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching monitoring data:', error);
        setClasses(mockClasses);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Quick Actions Functions
  const handleGenerateReport = () => {
    alert("Generating comprehensive monitoring report...\n\nThis would typically:\n- Create a PDF report\n- Include all class statistics\n- Show attendance trends\n- Export to your downloads folder");
    
    // In a real app, this would:
    // 1. Call an API to generate report
    // 2. Show download progress
    // 3. Provide download link
    console.log("Generating report for classes:", classes);
  };

  const handleExportData = () => {
    // Create CSV data
    const csvData = [
      ['Course', 'Course Code', 'Week', 'Topic', 'Students', 'Total Students', 'Attendance Rate', 'Date', 'Status'],
      ...classes.map(c => [
        c.course,
        c.course_code,
        c.week,
        c.topic,
        c.students,
        c.total_students,
        `${c.attendance_rate}%`,
        c.date,
        c.status
      ])
    ].map(row => row.join(',')).join('\n');

    // Create and download CSV file
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `monitoring-data-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    alert("Data exported successfully as CSV file!");
  };

  const handleViewAnalytics = () => {
    // In a real app, this would navigate to analytics page or show modal
    alert("Opening Advanced Analytics Dashboard...\n\nThis would show:\n- Attendance trends over time\n- Student performance metrics\n- Course comparison charts\n- Predictive analytics");
    
    console.log("Opening analytics for:", classes);
    
    // Example: You could navigate to an analytics page
    // navigate('/lecturer/analytics');
  };

  const handlePrintReport = () => {
    window.print();
    alert("Opening print dialog...\n\nYou can print the current monitoring dashboard as a report.");
  };

  // Calculate overall statistics
  const calculateStats = () => {
    const completedClasses = classes.filter(c => c.status === 'completed');
    const totalStudents = completedClasses.reduce((sum, c) => sum + c.students, 0);
    const totalCapacity = completedClasses.reduce((sum, c) => sum + c.total_students, 0);
    const averageAttendance = totalCapacity > 0 ? Math.round((totalStudents / totalCapacity) * 100) : 0;
    
    return {
      totalClasses: classes.length,
      completedClasses: completedClasses.length,
      averageAttendance,
      upcomingClasses: classes.filter(c => c.status === 'upcoming').length
    };
  };

  const stats = calculateStats();

  // Filter classes based on active filter
  const filteredClasses = activeFilter === 'all' 
    ? classes 
    : classes.filter(c => c.status === activeFilter);

  // Styles
  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '28px',
    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.08), 0 4px 12px rgba(123, 31, 162, 0.06)',
  };

  const buttonStyle = {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: 'rgba(255, 255, 255, 0.9)',
    color: '#7b1fa2',
    border: '2px solid #7b1fa2',
  };

  const filterButtonStyle = (isActive) => ({
    padding: '12px 20px',
    background: isActive ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'transparent',
    color: isActive ? 'white' : '#7b1fa2',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  });

  const getAttendanceColor = (rate) => {
    if (rate >= 80) return '#28a745';
    if (rate >= 60) return '#ffc107';
    return '#dc3545';
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
        padding: '40px 25px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #7b1fa2',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading monitoring data...</p>
        </div>
      </div>
    );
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '35px 40px',
        marginBottom: '30px',
        borderRadius: '32px',
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.5rem', fontWeight: '700' }}>
            Lecture Monitoring Dashboard
          </h1>
          <p style={{ color: '#555', margin: '8px 0 0 0', fontSize: '1.1rem' }}>
            Track and analyze your teaching performance and class attendance
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '28px',
        marginBottom: '30px',
      }}>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.3rem' }}>Total Classes</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#7b1fa2' }}>
            {stats.totalClasses}
          </p>
          <p style={{ margin: 0, color: '#666' }}>All scheduled lectures</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.3rem' }}>Completed</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#7b1fa2' }}>
            {stats.completedClasses}
          </p>
          <p style={{ margin: 0, color: '#666' }}>Lectures conducted</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.3rem' }}>Avg Attendance</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#7b1fa2' }}>
            {stats.averageAttendance}%
          </p>
          <p style={{ margin: 0, color: '#666' }}>Across all classes</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.3rem' }}>Upcoming</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#7b1fa2' }}>
            {stats.upcomingClasses}
          </p>
          <p style={{ margin: 0, color: '#666' }}>Scheduled lectures</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{
        ...cardStyle,
        marginBottom: '30px',
        padding: '20px',
      }}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.3rem' }}>Filter Classes</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveFilter('all')}
            style={filterButtonStyle(activeFilter === 'all')}
          >
            All Classes ({classes.length})
          </button>
          <button
            onClick={() => setActiveFilter('completed')}
            style={filterButtonStyle(activeFilter === 'completed')}
          >
            Completed ({stats.completedClasses})
          </button>
          <button
            onClick={() => setActiveFilter('upcoming')}
            style={filterButtonStyle(activeFilter === 'upcoming')}
          >
            Upcoming ({stats.upcomingClasses})
          </button>
        </div>
      </div>

      {/* Classes List */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.3rem' }}>
          {activeFilter === 'all' ? 'All Classes' : 
           activeFilter === 'completed' ? 'Completed Classes' : 'Upcoming Classes'}
        </h3>
        
        {filteredClasses.length === 0 ? (
          <div style={{
            ...cardStyle,
            padding: '40px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
              No classes found for the selected filter.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredClasses.map(c => (
              <div key={c.id} style={{
                ...cardStyle,
                borderLeft: `4px solid ${c.status === 'completed' ? '#28a745' : '#ffc107'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 10px 0', color: '#7b1fa2', fontSize: '1.2rem' }}>
                      {c.course} ({c.course_code})
                    </h4>
                    <p style={{ margin: '5px 0', color: '#666' }}>
                      <strong>Week {c.week}</strong> • {new Date(c.date).toLocaleDateString()}
                    </p>
                    <p style={{ margin: '5px 0', color: '#666' }}>
                      <strong>Topic:</strong> {c.topic}
                    </p>
                    
                    {c.status === 'completed' && (
                      <div style={{ marginTop: '10px' }}>
                        <p style={{ margin: '5px 0', color: '#666' }}>
                          <strong>Attendance:</strong> {c.students}/{c.total_students} students
                          <span style={{ 
                            marginLeft: '10px', 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '0.9rem', 
                            fontWeight: '600',
                            backgroundColor: getAttendanceColor(c.attendance_rate),
                            color: 'white'
                          }}>
                            {c.attendance_rate}% Attendance
                          </span>
                        </p>
                      </div>
                    )}
                    
                    {c.status === 'upcoming' && (
                      <p style={{ margin: '10px 0 0 0', color: '#666' }}>
                        <strong>Total Students:</strong> {c.total_students}
                      </p>
                    )}
                  </div>
                  
                  <div style={{
                    background: c.status === 'completed' 
                      ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' 
                      : 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textTransform: 'capitalize'
                  }}>
                    {c.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions - NOW FUNCTIONAL */}
      <div style={cardStyle}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.3rem' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button 
            onClick={handleGenerateReport}
            style={buttonStyle}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Generate Report
          </button>
          <button 
            onClick={handleExportData}
            style={secondaryButtonStyle}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
             Export Data
          </button>
          <button 
            onClick={handleViewAnalytics}
            style={secondaryButtonStyle}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            View Analytics
          </button>
          <button 
            onClick={handlePrintReport}
            style={secondaryButtonStyle}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
             Print Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default LecturerMonitoringPage;