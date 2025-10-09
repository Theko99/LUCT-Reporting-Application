import React, { useEffect, useState } from 'react';
import { plAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/dashboard.css';

function PLMonitoringPage() {
  const [monitoringData, setMonitoringData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMonitoring() {
      try {
        setLoading(true);
        const data = await plAPI.getMonitoring();
        setMonitoringData(data);
      } catch (error) {
        console.error('Failed to fetch monitoring data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchMonitoring();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!monitoringData) {
    return <p>No monitoring data available.</p>;
  }

  return (
    <div className="dashboard-container">
      <h2>Program Leader Monitoring</h2>
      {/* Render monitoring data here */}
      <pre>{JSON.stringify(monitoringData, null, 2)}</pre>
    </div>
  );
}

export default PLMonitoringPage;
