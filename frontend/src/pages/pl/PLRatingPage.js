import React, { useEffect, useState } from "react";
import { plAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/dashboard.css';

function PLRatingPage() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRatings() {
      try {
        setLoading(true);
        const data = await plAPI.getRatings();
        setRatings(data.ratings || []);
      } catch (error) {
        console.error('Failed to fetch ratings:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchRatings();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-container" style={{ color: '#7b1fa2' }}>
      <h2 className="dashboard-title">Faculty Rating System</h2>

      {/* Rating Summary */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 className="card-title">Average Rating</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50', margin: 0 }}>4.5</p>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Total Faculty</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3', margin: 0 }}>24</p>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Rated Courses</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800', margin: 0 }}>18</p>
        </div>
      </div>

      {/* Ratings Table */}
      <div className="dashboard-card">
        <h3 className="card-title">Faculty Ratings</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e1bee7' }}>
              <th style={{ padding: '12px', textAlign: 'left', color: '#7b1fa2' }}>Faculty</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#7b1fa2' }}>Course</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#7b1fa2' }}>Rating</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#7b1fa2' }}>Students</th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#7b1fa2' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f3e5f5' }}>
                <td style={{ padding: '12px' }}>{item.faculty}</td>
                <td style={{ padding: '12px' }}>{item.course}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    color: item.rating >= 4.0 ? '#4caf50' : item.rating >= 3.0 ? '#ff9800' : '#f44336',
                    fontWeight: 'bold'
                  }}>
                    {item.rating}/5.0
                  </span>
                </td>
                <td style={{ padding: '12px' }}>{item.students}</td>
                <td style={{ padding: '12px' }}>
                  <button className="action-btn">
                    View Details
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

export default PLRatingPage;
