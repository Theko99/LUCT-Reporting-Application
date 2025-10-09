import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function LecturerReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/lecturer/reports', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setReports(res.data);
      } catch (err) {
        setError('Failed to load reports');
        console.error('Error fetching reports:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  // Filter and search reports
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.className?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.courseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.courseCode?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'recent') {
      const reportDate = new Date(report.dateOfLecture);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return matchesSearch && reportDate >= oneWeekAgo;
    }
    
    return matchesSearch;
  });

  // Calculate statistics
  const stats = {
    total: reports.length,
    thisWeek: reports.filter(report => {
      const reportDate = new Date(report.dateOfLecture);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return reportDate >= oneWeekAgo;
    }).length,
    totalStudents: reports.reduce((sum, report) => sum + (report.actualStudentsPresent || 0), 0)
  };

  const handleDeleteReport = async (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/lecturer/reports/${reportId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setReports(reports.filter(report => report.id !== reportId));
      } catch (err) {
        setError('Failed to delete report');
      }
    }
  };

  const handleViewReport = (reportId) => {
    navigate(`/lecturer/reports/${reportId}`);
  };

  const handleEditReport = (reportId) => {
    navigate(`/lecturer/reports/edit/${reportId}`);
  };

  // Styles matching your app design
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
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading reports...</p>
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
            Lecture Reports
          </h1>
          <p style={{ color: '#555', margin: '8px 0 0 0', fontSize: '1.1rem' }}>
            Manage and review your submitted lecture reports
          </p>
        </div>
        <Link 
          to="/lecturer/reports/new" 
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          + New Report
        </Link>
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
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Reports</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.total}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>All submitted reports</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>This Week</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.thisWeek}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Recent submissions</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '15px', fontSize: '1.2rem' }}>Total Students</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#7b1fa2' }}>
            {stats.totalStudents}
          </p>
          <p style={{ margin: '10px 0 0 0', color: '#666' }}>Across all reports</p>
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
              placeholder="Search by class name, course..."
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
              All Reports
            </button>
            <button
              onClick={() => setFilter('recent')}
              style={{
                ...smallButtonStyle,
                background: filter === 'recent' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'transparent',
                color: filter === 'recent' ? 'white' : '#7b1fa2',
                border: filter === 'recent' ? 'none' : '2px solid #7b1fa2'
              }}
            >
              This Week
            </button>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div style={cardStyle}>
        <h3 style={{ color: '#7b1fa2', marginBottom: '25px', fontSize: '1.5rem' }}>
          Your Reports ({filteredReports.length})
        </h3>

        {filteredReports.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
              {reports.length === 0 ? 'No reports submitted yet.' : 'No reports match your search.'}
            </p>
            {reports.length === 0 && (
              <Link to="/lecturer/reports/new" style={buttonStyle}>
                Create Your First Report
              </Link>
            )}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Class</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Date</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Course</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Students</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Venue</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #e9ecef', color: '#7b1fa2', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map(report => (
                  <tr key={report.id} style={{ borderBottom: '1px solid #f8f9fa' }}>
                    <td style={{ padding: '15px', color: '#333', fontWeight: '500' }}>{report.className}</td>
                    <td style={{ padding: '15px', color: '#666' }}>{new Date(report.dateOfLecture).toLocaleDateString()}</td>
                    <td style={{ padding: '15px', color: '#666' }}>
                      <div style={{ fontWeight: '500', color: '#333' }}>{report.courseName}</div>
                      <div style={{ fontSize: '0.9rem', color: '#888' }}>{report.courseCode}</div>
                    </td>
                    <td style={{ padding: '15px', color: '#666' }}>
                      <span style={{ 
                        padding: '4px 12px', 
                        borderRadius: '20px', 
                        fontSize: '0.9rem', 
                        fontWeight: '600',
                        backgroundColor: report.actualStudentsPresent > 30 ? '#28a745' : '#ffc107',
                        color: 'white'
                      }}>
                        {report.actualStudentsPresent}
                      </span>
                    </td>
                    <td style={{ padding: '15px', color: '#666' }}>{report.venue}</td>
                    <td style={{ padding: '15px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleViewReport(report.id)}
                          style={{
                            ...smallButtonStyle,
                            background: 'transparent',
                            color: '#2196f3',
                            border: '1px solid #2196f3'
                          }}
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleEditReport(report.id)}
                          style={{
                            ...smallButtonStyle,
                            background: 'transparent',
                            color: '#ff9800',
                            border: '1px solid #ff9800'
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteReport(report.id)}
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
    </div>
  );
}

export default LecturerReports;