import React, { useEffect, useState } from "react";
import { plAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/dashboard.css';

function PLReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        setLoading(true);
        const data = await plAPI.getReports();
        setReports(data.reports || []);
      } catch (error) {
        console.error('Failed to fetch reports:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  const analyticsData = [
    { metric: "Student Performance", current: 85, previous: 82, trend: "up" },
    { metric: "Course Completion", current: 92, previous: 88, trend: "up" },
    { metric: "Faculty Engagement", current: 78, previous: 80, trend: "down" },
    { metric: "Resource Utilization", current: 65, previous: 60, trend: "up" }
  ];

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Performance Analytics</h2>

      {/* Analytics Dashboard */}
      <div className="dashboard-grid">
        {analyticsData.map((item, index) => (
          <div key={index} className="dashboard-card">
            <h3 className="card-title">{item.metric}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1976d2' }}>
                {item.current}%
              </span>
              <span style={{
                color: item.trend === 'up' ? '#4caf50' : '#f44336',
                fontWeight: 'bold'
              }}>
                {item.trend === 'up' ? '↗' : '↘'} {Math.abs(item.current - item.previous)}%
              </span>
            </div>
            <p style={{ color: '#666', fontSize: '14px', margin: '10px 0 0 0' }}>
              Previous: {item.previous}%
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-card">
        <h3 className="card-title">Performance Trends</h3>
        <div style={{
          height: '300px',
          background: 'linear-gradient(180deg, #e3f2fd 0%, #fafafa 100%)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #90caf9'
        }}>
          <p style={{ color: '#666', fontSize: '18px' }}>Performance Charts Visualization</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="quick-actions">
        <button className="action-btn">
          Generate Report
        </button>
        <button className="action-btn">
          Export Data
        </button>
      </div>
    </div>
  );
}

export default PLReportsPage;
