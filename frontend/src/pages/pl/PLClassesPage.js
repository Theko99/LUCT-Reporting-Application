import React, { useEffect, useState } from "react";
import { plAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/dashboard.css';

function PLClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchClasses() {
      try {
        setLoading(true);
        const data = await plAPI.getClasses();
        setClasses(data.classes || []);
      } catch (error) {
        console.error('Failed to fetch classes:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchClasses();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Class Management</h2>

      {/* Class Statistics */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 className="card-title">Total Classes</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50', margin: 0 }}>15</p>
        </div>
        <div className="dashboard-card">
          <h3 className="card-title">Active Classes</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50', margin: 0 }}>12</p>
        </div>
        <div className="dashboard-card">
          <h3 className="card-title">Total Students</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50', margin: 0 }}>485</p>
        </div>
      </div>

      {/* Classes Table */}
      <div className="dashboard-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 className="card-title">Class List</h3>
          <button className="action-btn">
            Add New Class
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #c8e6c9' }}>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Class Name</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Program</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Students</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Faculty</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#2e7d32' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((classItem) => (
              <tr key={classItem.id} style={{ borderBottom: '1px solid #e8f5e8' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>{classItem.name}</td>
                <td style={{ padding: '12px' }}>{classItem.program}</td>
                <td style={{ padding: '12px' }}>{classItem.students}</td>
                <td style={{ padding: '12px' }}>{classItem.faculty}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: classItem.status === 'Active' ? '#e8f5e8' : '#fff3e0',
                    color: classItem.status === 'Active' ? '#2e7d32' : '#ef6c00'
                  }}>
                    {classItem.status}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>
                  <button style={{
                    padding: '6px 12px',
                    background: '#4caf50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginRight: '8px',
                    fontSize: '12px'
                  }}>
                    Edit
                  </button>
                  <button style={{
                    padding: '6px 12px',
                    background: '#f44336',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PLClassesPage;
