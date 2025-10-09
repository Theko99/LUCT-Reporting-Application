import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PRLReports() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([
    { id: 1, course: 'CS101', title: 'Week 9 Lecture Report', date: '2024-01-15', status: 'Pending Review' },
    { id: 2, course: 'MATH202', title: 'Mid-term Assessment', date: '2024-01-14', status: 'Reviewed' },
    { id: 3, course: 'DS301', title: 'Lab Session Report', date: '2024-01-13', status: 'Pending Review' },
  ]);

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '32px',
    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.08), 0 4px 12px rgba(123, 31, 162, 0.06)',
  };

  const provideFeedback = (reportId) => {
    // Simulate providing feedback
    setReports(reports.map(report => 
      report.id === reportId 
        ? { ...report, status: 'Feedback Provided' }
        : report
    ));
    alert(`Feedback provided for report #${reportId}`);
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
            Lecture Reports & Feedback
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.1rem' }}>
            Review lecture reports and provide academic feedback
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

      <div style={{ display: 'grid', gap: '20px' }}>
        {reports.map(report => (
          <div key={report.id} style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: '#7b1fa2', margin: '0 0 8px 0' }}>{report.course} - {report.title}</h3>
                <p style={{ color: '#666', margin: '0 0 8px 0' }}>Date: {report.date}</p>
                <span style={{
                  padding: '4px 12px',
                  background: report.status === 'Pending Review' ? 'rgba(255, 152, 0, 0.1)' : 'rgba(76, 175, 80, 0.1)',
                  color: report.status === 'Pending Review' ? '#f57c00' : '#4caf50',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  {report.status}
                </span>
              </div>
              {report.status === 'Pending Review' && (
                <button
                  onClick={() => provideFeedback(report.id)}
                  style={{
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontWeight: '600',
                  }}
                >
                  Provide Feedback
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PRLReports;