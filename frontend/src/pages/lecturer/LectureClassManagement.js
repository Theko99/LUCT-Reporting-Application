import React, { useState, useEffect } from 'react';
import axios from 'axios';

function LectureClassManagement() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    className: '',
    schedule: '',
    venue: '',
    totalStudents: '',
    semester: '2025S1',
    status: 'active'
  });

  // Mock data - replace with your API call
  const mockClasses = [
    {
      id: 1,
      courseCode: "CS101",
      courseName: "Introduction to Programming",
      className: "CS101 - Class A",
      schedule: "Mon/Wed 10:00 AM",
      venue: "Tech Building Room 101",
      totalStudents: 45,
      enrolledStudents: 42,
      semester: "2025S1",
      status: "active"
    },
    {
      id: 2,
      courseCode: "MATH202",
      courseName: "Calculus II",
      className: "MATH202 - Class B", 
      schedule: "Tue/Thu 2:00 PM",
      venue: "Math Building Room 205",
      totalStudents: 40,
      enrolledStudents: 38,
      semester: "2025S1",
      status: "active"
    },
    {
      id: 3,
      courseCode: "DS301",
      courseName: "Data Structures",
      className: "DS301 - Lab Session",
      schedule: "Fri 9:00 AM",
      venue: "Computer Lab 3",
      totalStudents: 42,
      enrolledStudents: 35,
      semester: "2025S1",
      status: "upcoming"
    }
  ];

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      // Uncomment when your API is ready:
      // const res = await axios.get('http://localhost:5000/api/lecturer/classes', {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // setClasses(res.data);
      
      // Using mock data for now:
      setTimeout(() => {
        setClasses(mockClasses);
        setLoading(false);
      }, 1000);
      
    } catch (err) {
      setError('Failed to load classes');
      setLoading(false);
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      // Uncomment when your API is ready:
      // if (editingClass) {
      //   await axios.put(`http://localhost:5000/api/lecturer/classes/${editingClass.id}`, formData, {
      //     headers: { Authorization: `Bearer ${token}` }
      //   });
      // } else {
      //   await axios.post('http://localhost:5000/api/lecturer/classes', formData, {
      //     headers: { Authorization: `Bearer ${token}` }
      //   });
      // }
      
      // Mock implementation
      if (editingClass) {
        setClasses(classes.map(c => c.id === editingClass.id ? { ...formData, id: editingClass.id } : c));
      } else {
        const newClass = { ...formData, id: Date.now(), enrolledStudents: 0 };
        setClasses([...classes, newClass]);
      }
      
      setShowModal(false);
      resetForm();
      
    } catch (err) {
      setError('Failed to save class');
    }
  };

  const handleEditClass = (classItem) => {
    setEditingClass(classItem);
    setFormData({
      courseCode: classItem.courseCode,
      courseName: classItem.courseName,
      className: classItem.className,
      schedule: classItem.schedule,
      venue: classItem.venue,
      totalStudents: classItem.totalStudents,
      semester: classItem.semester,
      status: classItem.status
    });
    setShowModal(true);
  };

  const handleDeleteClass = async (classId) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        const token = localStorage.getItem('token');
        
        // Uncomment when your API is ready:
        // await axios.delete(`http://localhost:5000/api/lecturer/classes/${classId}`, {
        //   headers: { Authorization: `Bearer ${token}` }
        // });
        
        // Mock implementation
        setClasses(classes.filter(c => c.id !== classId));
        
      } catch (err) {
        setError('Failed to delete class');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      courseCode: '',
      courseName: '',
      className: '',
      schedule: '',
      venue: '',
      totalStudents: '',
      semester: '2025S1',
      status: 'active'
    });
    setEditingClass(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Filter and search classes
  const filteredClasses = classes.filter(classItem => {
    const matchesSearch = classItem.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classItem.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classItem.className.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    return matchesSearch && classItem.status === filter;
  });

  // Calculate statistics
  const stats = {
    totalClasses: classes.length,
    activeClasses: classes.filter(c => c.status === 'active').length,
    totalStudents: classes.reduce((sum, c) => sum + c.enrolledStudents, 0),
    upcomingClasses: classes.filter(c => c.status === 'upcoming').length
  };

  // Styles matching your app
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

  const smallButtonStyle = {
    padding: '8px 16px',
    fontSize: '0.9rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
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
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading classes...</p>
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
            Class Management
          </h1>
          <p style={{ color: '#555', margin: '8px 0 0 0', fontSize: '1.1rem' }}>
            Manage your classes, schedules, and student enrollment
          </p>
        </div>
        <button 
          onClick={openCreateModal}
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          + Create New Class
        </button>
      </div>

      {error && (
        <div style={{
          ...cardStyle,
          background: 'rgba(248, 215, 218, 0.9)',
          borderLeft: '4px solid #dc3545',
          marginBottom: '30px'
        }}>
          <p style={{ color: '#dc3545', margin: 0, fontWeight: '600' }}>{error}</p>
        </div>
      )}

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '25px',
        marginBottom: '30px'
      }}>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Classes</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.totalClasses}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>All your classes</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Active Classes</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.activeClasses}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Currently running</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Students</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.totalStudents}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Across all classes</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Upcoming</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.upcomingClasses}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Future classes</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div style={{
        ...cardStyle,
        marginBottom: '30px',
        padding: '25px'
      }}>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <input
              type="text"
              placeholder="Search by course code, name, or class..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 20px',
                border: '2px solid #e9ecef',
                borderRadius: '12px',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => e.target.borderColor = '#7b1fa2'}
              onBlur={(e) => e.target.borderColor = '#e9ecef'}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setFilter('all')}
              style={{
                ...smallButtonStyle,
                background: filter === 'all' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'transparent',
                color: filter === 'all' ? 'white' : '#7b1fa2',
                border: filter === 'all' ? 'none' : '2px solid #7b1fa2'
              }}
            >
              All Classes
            </button>
            <button
              onClick={() => setFilter('active')}
              style={{
                ...smallButtonStyle,
                background: filter === 'active' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'transparent',
                color: filter === 'active' ? 'white' : '#7b1fa2',
                border: filter === 'active' ? 'none' : '2px solid #7b1fa2'
              }}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              style={{
                ...smallButtonStyle,
                background: filter === 'upcoming' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'transparent',
                color: filter === 'upcoming' ? 'white' : '#7b1fa2',
                border: filter === 'upcoming' ? 'none' : '2px solid #7b1fa2'
              }}
            >
              Upcoming
            </button>
          </div>
        </div>
      </div>

      {/* Classes Table */}
      <div style={cardStyle}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.5rem' }}>
          Your Classes ({filteredClasses.length})
        </h3>

        {filteredClasses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
              {classes.length === 0 ? 'No classes created yet.' : 'No classes match your search.'}
            </p>
            {classes.length === 0 && (
              <button onClick={openCreateModal} style={buttonStyle}>
                Create Your First Class
              </button>
            )}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Class</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Course</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Schedule</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Students</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Venue</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Status</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map(classItem => (
                  <tr key={classItem.id} style={{ borderBottom: '1px solid #f8f9fa' }}>
                    <td style={{ padding: '15px', color: '#333', fontWeight: '500' }}>
                      {classItem.className}
                      <div style={{ fontSize: '0.9rem', color: '#888' }}>{classItem.courseCode}</div>
                    </td>
                    <td style={{ padding: '15px', color: '#666' }}>{classItem.courseName}</td>
                    <td style={{ padding: '15px', color: '#666' }}>{classItem.schedule}</td>
                    <td style={{ padding: '15px', color: '#666' }}>
                      <span style={{ 
                        padding: '4px 12px', 
                        borderRadius: '20px', 
                        fontSize: '0.9rem', 
                        fontWeight: '600',
                        backgroundColor: classItem.enrolledStudents > 30 ? '#28a745' : '#ffc107',
                        color: 'white'
                      }}>
                        {classItem.enrolledStudents}/{classItem.totalStudents}
                      </span>
                    </td>
                    <td style={{ padding: '15px', color: '#666' }}>{classItem.venue}</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        backgroundColor: 
                          classItem.status === 'active' ? '#28a745' :
                          classItem.status === 'upcoming' ? '#ffc107' : '#6c757d',
                        color: 'white',
                        textTransform: 'capitalize'
                      }}>
                        {classItem.status}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleEditClass(classItem)}
                          style={{
                            ...smallButtonStyle,
                            background: 'transparent',
                            color: '#2196f3',
                            border: '1px solid #2196f3'
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClass(classItem.id)}
                          style={{
                            ...smallButtonStyle,
                            background: 'transparent',
                            color: '#dc3545',
                            border: '1px solid #dc3545'
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Class Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            ...cardStyle,
            maxWidth: '500px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ color: '#7b1fa2', marginBottom: '25px' }}>
              {editingClass ? 'Edit Class' : 'Create New Class'}
            </h2>
            
            <form onSubmit={handleCreateClass}>
              <div style={{ display: 'grid', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Course Code *
                  </label>
                  <input
                    type="text"
                    value={formData.courseCode}
                    onChange={(e) => setFormData({...formData, courseCode: e.target.value})}
                    placeholder="e.g., CS101"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Course Name *
                  </label>
                  <input
                    type="text"
                    value={formData.courseName}
                    onChange={(e) => setFormData({...formData, courseName: e.target.value})}
                    placeholder="e.g., Introduction to Programming"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Class Name *
                  </label>
                  <input
                    type="text"
                    value={formData.className}
                    onChange={(e) => setFormData({...formData, className: e.target.value})}
                    placeholder="e.g., CS101 - Class A"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Schedule *
                  </label>
                  <input
                    type="text"
                    value={formData.schedule}
                    onChange={(e) => setFormData({...formData, schedule: e.target.value})}
                    placeholder="e.g., Mon/Wed 10:00 AM"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Venue *
                  </label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData({...formData, venue: e.target.value})}
                    placeholder="e.g., Tech Building Room 101"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Total Students *
                  </label>
                  <input
                    type="number"
                    value={formData.totalStudents}
                    onChange={(e) => setFormData({...formData, totalStudents: e.target.value})}
                    placeholder="e.g., 45"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Semester
                  </label>
                  <select
                    value={formData.semester}
                    onChange={(e) => setFormData({...formData, semester: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                  >
                    <option value="2025S1">2025 Semester 1</option>
                    <option value="2025S2">2025 Semester 2</option>
                    <option value="2026S1">2026 Semester 1</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontWeight: '500' }}>
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                  >
                    <option value="active">Active</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
                <button 
                  type="submit" 
                  style={buttonStyle}
                >
                  {editingClass ? 'Update Class' : 'Create Class'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  style={{
                    ...buttonStyle,
                    background: 'rgba(255, 255, 255, 0.9)',
                    color: '#7b1fa2',
                    border: '2px solid #7b1fa2'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LectureClassManagement;