import React, { useState, useEffect } from 'react';
import { exportToExcel } from '../../utilis/excelExport';

function StudentGradesPage() {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with sample data
    setTimeout(() => {
      const sampleGrades = [
        {
          id: 1,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          semester: "Fall 2023",
          assignment: "Programming Assignment 1",
          type: "Assignment",
          score: 85,
          max_score: 100,
          percentage: 85,
          grade: "A",
          weight: 15,
          date: "2025-01-15",
          feedback: "Good work on the basic structure."
        },
        {
          id: 2,
          course: "CS102 - Data Structures",
          course_code: "CS102",
          semester: "Fall 2023",
          assignment: "Linked List Implementation",
          type: "Assignment",
          score: 92,
          max_score: 100,
          percentage: 92,
          grade: "A",
          weight: 20,
          date: "2025-01-20",
          feedback: "Excellent implementation with proper error handling."
        },
        {
          id: 3,
          course: "CS101 - Introduction to Programming",
          course_code: "CS101",
          semester: "Fall 2023",
          assignment: "Midterm Exam",
          type: "Exam",
          score: 78,
          max_score: 100,
          percentage: 78,
          grade: "B",
          weight: 30,
          date: "2025-02-01",
          feedback: "Good understanding of concepts, needs more practice with algorithms."
        }
      ];
      setGrades(sampleGrades);
      setLoading(false);
    }, 1000);
  }, []);

  const exportGrades = () => {
    const excelData = grades.map(grade => ({
      'Course': grade.course,
      'Semester': grade.semester,
      'Assignment': grade.assignment,
      'Score': `${grade.score}/${grade.max_score}`,
      'Grade': grade.grade
    }));
    exportToExcel(excelData, 'student_grades');
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return '#4caf50';
      case 'B': return '#2196f3';
      case 'C': return '#ff9800';
      case 'D': return '#ff5722';
      case 'F': return '#f44336';
      default: return '#7b1fa2';
    }
  };

  const getGradeBackground = (grade) => {
    switch (grade) {
      case 'A': return '#e8f5e8';
      case 'B': return '#e3f2fd';
      case 'C': return '#fff3e0';
      case 'D': return '#ffebee';
      case 'F': return '#ffebee';
      default: return '#f3e5f5';
    }
  };

  const calculateGPA = () => {
    if (grades.length === 0) return 0;
    const totalPoints = grades.reduce((sum, grade) => {
      const gradePoints = { 'A': 4.0, 'B': 3.0, 'C': 2.0, 'D': 1.0, 'F': 0.0 }[grade.grade] || 0;
      return sum + (gradePoints * grade.weight);
    }, 0);
    const totalWeight = grades.reduce((sum, grade) => sum + grade.weight, 0);
    return (totalPoints / totalWeight).toFixed(2);
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #e1bee7 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '32px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 25px 50px rgba(156, 39, 176, 0.1), 0 15px 35px rgba(156, 39, 176, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid rgba(171, 71, 188, 0.3)',
            borderTop: '4px solid #ab47bc',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px auto'
          }}></div>
          <h3 style={{ color: '#7b1fa2', margin: '0' }}>Loading Academic Performance...</h3>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #e1bee7 100%)',
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Header Section */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '32px',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: '0 25px 50px rgba(156, 39, 176, 0.1), 0 15px 35px rgba(156, 39, 176, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            color: '#7b1fa2',
            margin: '0 0 10px 0',
            fontSize: '2.5rem',
            fontWeight: '300'
          }}>
            Academic Performance
          </h1>
          <p style={{
            color: '#666',
            margin: '0',
            fontSize: '1.1rem'
          }}>
            Track your grades and academic progress
          </p>
        </div>
        <button
          onClick={exportGrades}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(171, 71, 188, 0.3)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
           Export Grades
        </button>
      </div>

      {/* GPA Summary Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '24px',
        padding: '25px',
        marginBottom: '30px',
        boxShadow: '0 25px 50px rgba(156, 39, 176, 0.1), 0 15px 35px rgba(156, 39, 176, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        textAlign: 'center'
      }}>
        <h2 style={{
          color: '#7b1fa2',
          margin: '0 0 15px 0',
          fontSize: '1.8rem',
          fontWeight: '300'
        }}>
          Current GPA
        </h2>
        <div style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          color: '#ab47bc',
          marginBottom: '10px'
        }}>
          {calculateGPA()}
        </div>
        <p style={{
          color: '#666',
          margin: '0',
          fontSize: '0.9rem'
        }}>
          Based on {grades.length} graded assignments
        </p>
      </div>

      {/* Grades Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '25px'
      }}>
        {grades.map(grade => (
          <div key={grade.id} style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '24px',
            padding: '25px',
            boxShadow: '0 25px 50px rgba(156, 39, 176, 0.1), 0 15px 35px rgba(156, 39, 176, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)'
          }}>
            {/* Grade Badge */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <div style={{
                background: getGradeBackground(grade.grade),
                color: getGradeColor(grade.grade),
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                border: `2px solid ${getGradeColor(grade.grade)}`
              }}>
                {grade.grade}
              </div>
              <div style={{
                background: grade.type === 'Exam' ? '#ffebee' : '#e3f2fd',
                color: grade.type === 'Exam' ? '#d32f2f' : '#1976d2',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                {grade.type}
              </div>
            </div>

            {/* Assignment Title */}
            <h3 style={{
              color: '#7b1fa2',
              margin: '0 0 10px 0',
              fontSize: '1.3rem',
              fontWeight: '500'
            }}>
              {grade.assignment}
            </h3>

            {/* Course Info */}
            <p style={{
              color: '#666',
              margin: '0 0 15px 0',
              fontSize: '0.95rem'
            }}>
              {grade.course} • {grade.semester}
            </p>

            {/* Score Progress Bar */}
            <div style={{ marginBottom: '15px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '5px',
                fontSize: '0.9rem',
                color: '#666'
              }}>
                <span>Score</span>
                <span>{grade.score}/{grade.max_score} ({grade.percentage}%)</span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: 'rgba(171, 71, 188, 0.1)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${grade.percentage}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${getGradeColor(grade.grade)}, ${getGradeColor(grade.grade)}dd)`,
                  borderRadius: '4px',
                  
                }}></div>
              </div>
            </div>

            {/* Weight and Date */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '15px',
              fontSize: '0.9rem',
              color: '#666'
            }}>
              <span>Weight: {grade.weight}%</span>
              <span> {new Date(grade.date).toLocaleDateString()}</span>
            </div>

            {/* Feedback */}
            {grade.feedback && (
              <div style={{
                background: 'rgba(171, 71, 188, 0.05)',
                border: '1px solid rgba(171, 71, 188, 0.1)',
                borderRadius: '12px',
                padding: '15px'
              }}>
                <div style={{
                  fontSize: '0.9rem',
                  color: '#7b1fa2',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>
                   Instructor Feedback
                </div>
                <p style={{
                  margin: '0',
                  fontSize: '0.9rem',
                  color: '#666',
                  lineHeight: '1.4'
                }}>
                  {grade.feedback}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentGradesPage;
