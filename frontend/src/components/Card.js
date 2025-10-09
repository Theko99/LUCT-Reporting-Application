import React from 'react';

const Card = ({ title, value, children }) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      minWidth: '200px',
      flex: '1'
    }}>
      <h3 style={{ marginBottom: '12px' }}>{title}</h3>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</div>
      {children}
    </div>
  );
};

export default Card;
