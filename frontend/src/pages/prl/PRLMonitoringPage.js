import React, { useEffect, useState } from 'react';
import { prlAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

function PRLMonitoringPage() {
  const [monitoringData, setMonitoringData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMonitoring() {
      try {
        setLoading(true);
        const data = await prlAPI.getMonitoring();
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
      <h2>Principal Lecturer Monitoring</h2>
      {/* Render monitoring data here */}
      <pre>{JSON.stringify(monitoringData, null, 2)}</pre>
    </div>
  );
}

export default PRLMonitoringPage;
