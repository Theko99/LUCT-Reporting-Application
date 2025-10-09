import React from 'react';

const BarChart = ({ data, labels, title }) => {
  const max = Math.max(...data);

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      minWidth: '300px',
      marginTop: '20px'
    }}>
      <h3 style={{ marginBottom: '12px' }}>{title}</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '150px' }}>
        {data.map((value, idx) => (
          <div key={idx} style={{
            height: `${(value / max) * 100}%`,
            width: '30px',
            backgroundColor: '#6B3F69',
            borderRadius: '6px',
            transition: 'height 0.3s ease'
          }} title={`${labels[idx]}: ${value}`}></div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.9rem' }}>
        {labels.map((label, idx) => (
          <div key={idx} style={{ width: '30px', textAlign: 'center' }}>{label}</div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
