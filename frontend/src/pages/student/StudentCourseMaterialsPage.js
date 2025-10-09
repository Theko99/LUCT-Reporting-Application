import React, { useState, useEffect } from 'react';

function StudentCourseMaterialsPage() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate API call with sample data
    setTimeout(() => {
      const sampleMaterials = [
        {
          id: 1,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Lecture 1: Introduction to Programming Concepts",
          type: "Lecture Notes",
          file: "cs101_lecture1.pdf",
          size: "2.5 MB",
          uploaded: "2025-01-15",
          downloads: 45
        },
        {
          id: 2,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Programming Assignment 1 - Hello World",
          type: "Assignment",
          file: "cs101_assignment1.pdf",
          size: "1.2 MB",
          uploaded: "2025-01-16",
          downloads: 38
        },
        {
          id: 3,
          course: "MATH202 - Calculus II",
          course_code: "MATH202",
          title: "Integration Techniques Guide",
          type: "Study Guide",
          file: "math202_integration_guide.pdf",
          size: "3.1 MB",
          uploaded: "2025-01-18",
          downloads: 52
        },
        {
          id: 4,
          course: "GS101 - General Studies",
          course_code: "GS101",
          title: "Academic Writing Workshop Slides",
          type: "Presentation",
          file: "gs101_writing_workshop.pptx",
          size: "5.8 MB",
          uploaded: "2025-01-19",
          downloads: 29
        },
        {
          id: 5,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Code Examples - Variables and Data Types",
          type: "Code Samples",
          file: "cs101_variables_examples.zip",
          size: "850 KB",
          uploaded: "2025-01-20",
          downloads: 67
        }
      ];
      setMaterials(sampleMaterials);
      setLoading(false);
    }, 1000);
  }, []);

  // Get unique courses for filter
  const courses = ['all', ...new Set(materials.map(material => material.course))];

  // Filter materials based on selection and search
  const filteredMaterials = materials.filter(material => {
    const matchesCourse = selectedCourse === 'all' || material.course === selectedCourse;
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCourse && matchesSearch;
  });

  const getFileIcon = (type) => {
    switch(type.toLowerCase()) {
      case 'lecture notes': return '📄';
      case 'assignment': return '📝';
      case 'study guide': return '📚';
      case 'presentation': return '📊';
      case 'code samples': return '💻';
      default: return '📁';
    }
  };

  const handleDownload = (material) => {
    // Simulate download
    alert(`Downloading: ${material.title}`);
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
        <p style={{ marginTop: '15px', color: '#666', fontSize: '16px' }}>Loading course materials...</p>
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
        }}>📖 Course Materials</h2>
        <p style={{
          margin: 0,
          color: '#666',
          fontSize: '1.1rem',
          opacity: 0.9
        }}>Access lecture notes, assignments, and study materials</p>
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
            }}>Search Materials</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or type..."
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

      {/* Materials List */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          padding: '0 10px'
        }}>
          <h3 style={{ color: '#7b1fa2', margin: 0 }}>Available Materials</h3>
          <span style={{ color: '#666', fontSize: '14px' }}>
            Showing {filteredMaterials.length} of {materials.length} materials
          </span>
        </div>

        {filteredMaterials.length === 0 ? (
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
            <h4 style={{ color: '#666', marginBottom: '10px' }}>No materials found</h4>
            <p style={{ color: '#999', margin: 0 }}>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {filteredMaterials.map(material => (
              <div key={material.id} style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '20px',
                padding: '25px',
                boxShadow: `
                  0 15px 35px rgba(156, 39, 176, 0.08),
                  inset 0 1px 0 rgba(255, 255, 255, 0.6)
                `,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '20px',
                  alignItems: 'center'
                }}>
                  {/* File Icon */}
                  <div style={{
                    fontSize: '3rem',
                    opacity: 0.8
                  }}>
                    {getFileIcon(material.type)}
                  </div>

                  {/* Material Details */}
                  <div>
                    <h4 style={{
                      margin: '0 0 8px 0',
                      color: '#7b1fa2',
                      fontSize: '1.3rem'
                    }}>
                      {material.title}
                    </h4>
                    <p style={{
                      margin: '4px 0',
                      color: '#666',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}>
                      {material.course}
                    </p>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '10px',
                      marginTop: '12px'
                    }}>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Type:</strong> {material.type}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Size:</strong> {material.size}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Uploaded:</strong> {new Date(material.uploaded).toLocaleDateString()}
                      </span>
                      <span style={{ color: '#666', fontSize: '14px' }}>
                        <strong>Downloads:</strong> {material.downloads}
                      </span>
                    </div>
                  </div>

                  {/* Download Button */}
                  <button
                    onClick={() => handleDownload(material)}
                    style={{
                      padding: '12px 20px',
                      background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(171, 71, 188, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    📥 Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentCourseMaterialsPage;
