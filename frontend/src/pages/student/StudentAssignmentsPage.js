import React, { useState, useEffect } from 'react';

function StudentAssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [submittingAssignment, setSubmittingAssignment] = useState(null);

  useEffect(() => {
    // Simulate API call with sample data
    setTimeout(() => {
      const sampleAssignments = [
        {
          id: 1,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Programming Assignment 1 - Hello World",
          description: "Create a simple 'Hello World' program in Python and submit the source code.",
          due_date: "2025-10-25",
          status: "pending",
          submitted: false,
          grade: null,
          max_points: 100,
          instructions: "Submit your Python file (.py) with proper comments and documentation."
        },
        {
          id: 2,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Programming Assignment 2 - Variables and Data Types",
          description: "Demonstrate understanding of variables, data types, and basic operations in Python.",
          due_date: "2025-02-01",
          status: "pending",
          submitted: false,
          grade: null,
          max_points: 150,
          instructions: "Include examples of all primitive data types and their operations."
        },
        {
          id: 3,
          course: "MATH202 - Calculus II",
          course_code: "MATH202",
          title: "Integration Problem Set",
          description: "Solve 10 integration problems covering various techniques.",
          due_date: "2025-01-28",
          status: "submitted",
          submitted: true,
          submitted_date: "2025-12-26",
          grade: 85,
          max_points: 100,
          instructions: "Show all work and use proper mathematical notation."
        },
        {
          id: 4,
          course: "GS101 - General Studies",
          course_code: "GS101",
          title: "Research Paper Outline",
          description: "Submit a detailed outline for your research paper on academic writing.",
          due_date: "2025-07-05",
          status: "pending",
          submitted: false,
          grade: null,
          max_points: 50,
          instructions: "Include thesis statement, main points, and supporting evidence structure."
        },
        {
          id: 5,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          title: "Programming Assignment 3 - Control Structures",
          description: "Implement programs using if-else statements, loops, and functions.",
          due_date: "2025-11-08",
          status: "overdue",
          submitted: false,
          grade: null,
          max_points: 200,
          instructions: "Test all programs thoroughly and include sample outputs."
        }
      ];
      setAssignments(sampleAssignments);
      setLoading(false);
    }, 1000);
  }, []);

  // Get unique courses for filter
  const courses = ['all', ...new Set(assignments.map(assignment => assignment.course))];
  const statuses = ['all', 'pending', 'submitted', 'overdue'];

  // Filter assignments based on selection
  const filteredAssignments = assignments.filter(assignment => {
    const matchesCourse = selectedCourse === 'all' || assignment.course === selectedCourse;
    const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus;
    return matchesCourse && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#ffc107';
      case 'submitted': return '#28a745';
      case 'overdue': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return '⏳';
      case 'submitted': return '✅';
      case 'overdue': return '⚠️';
      default: return '📝';
    }
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleFileSubmit = (assignmentId, file) => {
    if (!file) {
      alert('Please select a file to submit.');
      return;
    }

    setSubmittingAssignment(assignmentId);

    // Simulate file upload
    setTimeout(() => {
      setAssignments(prev => prev.map(assignment =>
        assignment.id === assignmentId
          ? {
              ...assignment,
              status: 'submitted',
              submitted: true,
              submitted_date: new Date().toISOString().split('T')[0]
            }
          : assignment
      ));
      setSubmittingAssignment(null);
      alert('Assignment submitted successfully!');
    }, 2000);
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
        <p style={{ marginTop: '15px', color: '#666', fontSize: '16px' }}>Loading assignments...</p>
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
        }}>📝 Assignment Submission</h2>
        <p style={{
          margin: 0,
          color: '#666',
          fontSize: '1.1rem',
          opacity: 0.9
        }}>Submit your assignments and track submission status</p>
      </div>

      {/* Filters */}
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
            }}>Filter by Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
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
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          padding: '0 10px'
        }}>
          <h3 style={{ color: '#7b1fa2', margin: 0 }}>Your Assignments</h3>
          <span style={{ color: '#666', fontSize: '14px' }}>
            Showing {filteredAssignments.length} of {assignments.length} assignments
          </span>
        </div>

        {filteredAssignments.length === 0 ? (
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
            <div style={{ fontSize: '4rem', marginBottom: '20px', opacity: 0.5 }}>📝</div>
            <h4 style={{ color: '#666', marginBottom: '10px' }}>No assignments found</h4>
            <p style={{ color: '#999', margin: 0 }}>Try adjusting your filter criteria</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {filteredAssignments.map(assignment => (
              <div key={assignment.id} style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '20px',
                padding: '25px',
                boxShadow: `
                  0 15px 35px rgba(156, 39, 176, 0.08),
                  inset 0 1px 0 rgba(255, 255, 255, 0.6)
                `,
                borderLeft: `4px solid ${getStatusColor(assignment.status)}`,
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
                    {getStatusIcon(assignment.status)}
                  </div>

                  {/* Assignment Details */}
                  <div style={{ width: '100%' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'start',
                      marginBottom: '12px'
                    }}>
                      <div>
                        <h4 style={{
                          margin: '0 0 8px 0',
                          color: '#7b1fa2',
                          fontSize: '1.3rem'
                        }}>
                          {assignment.title}
                        </h4>
                        <p style={{
                          margin: '4px 0',
                          color: '#666',
                          fontSize: '1rem',
                          fontWeight: '600'
                        }}>
                          {assignment.course}
                        </p>
                      </div>
                      <div style={{
                        background: getStatusColor(assignment.status),
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        textAlign: 'center',
                        minWidth: '80px'
                      }}>
                        {assignment.status.toUpperCase()}
                      </div>
                    </div>

                    <p style={{
                      margin: '8px 0',
                      color: '#555',
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}>
                      {assignment.description}
                    </p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '10px',
                      marginTop: '12px',
                      fontSize: '14px'
                    }}>
                      <span style={{ color: '#666' }}>
                        <strong>Due:</strong> {new Date(assignment.due_date).toLocaleDateString()}
                      </span>
                      <span style={{
                        color: getDaysRemaining(assignment.due_date) < 0 ? '#dc3545' :
                               getDaysRemaining(assignment.due_date) <= 2 ? '#ffc107' : '#28a745'
                      }}>
                        <strong>Days Left:</strong> {getDaysRemaining(assignment.due_date)}
                      </span>
                      <span style={{ color: '#666' }}>
                        <strong>Points:</strong> {assignment.max_points}
                      </span>
                      {assignment.submitted && (
                        <span style={{ color: '#28a745' }}>
                          <strong>Grade:</strong> {assignment.grade}/{assignment.max_points}
                        </span>
                      )}
                    </div>

                    {/* Submission Section */}
                    {!assignment.submitted && (
                      <div style={{
                        marginTop: '20px',
                        padding: '15px',
                        background: 'rgba(248, 249, 250, 0.8)',
                        borderRadius: '10px',
                        border: '1px solid rgba(233, 236, 239, 0.8)'
                      }}>
                        <h5 style={{ margin: '0 0 10px 0', color: '#7b1fa2' }}>Submit Assignment</h5>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.zip,.rar,.txt"
                            style={{
                              flex: 1,
                              padding: '8px',
                              border: '1px solid #ddd',
                              borderRadius: '5px'
                            }}
                            id={`file-${assignment.id}`}
                          />
                          <button
                            onClick={() => {
                              const fileInput = document.getElementById(`file-${assignment.id}`);
                              handleFileSubmit(assignment.id, fileInput.files[0]);
                            }}
                            disabled={submittingAssignment === assignment.id}
                            style={{
                              padding: '8px 16px',
                              background: submittingAssignment === assignment.id
                                ? '#6c757d'
                                : 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                              color: 'white',
                              border: 'none',
                              borderRadius: '5px',
                              cursor: submittingAssignment === assignment.id ? 'not-allowed' : 'pointer',
                              fontSize: '14px'
                            }}
                          >
                            {submittingAssignment === assignment.id ? 'Submitting...' : 'Submit'}
                          </button>
                        </div>
                        <p style={{
                          margin: '8px 0 0 0',
                          fontSize: '12px',
                          color: '#666'
                        }}>
                          {assignment.instructions}
                        </p>
                      </div>
                    )}

                    {assignment.submitted && (
                      <div style={{
                        marginTop: '15px',
                        padding: '10px',
                        background: '#d4edda',
                        borderRadius: '8px',
                        border: '1px solid #c3e6cb'
                      }}>
                        <span style={{ color: '#155724', fontSize: '14px' }}>
                          ✅ Submitted on {new Date(assignment.submitted_date).toLocaleDateString()}
                        </span>
                      </div>
                    )}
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

export default StudentAssignmentsPage;
