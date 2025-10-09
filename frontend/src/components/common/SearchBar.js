import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange, placeholder = "Search..." }) => {
  return (
    <div style={{
      position: 'relative',
      marginBottom: '20px'
    }}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '12px 45px 12px 15px',
          border: '2px solid #e9ecef',
          borderRadius: '25px',
          fontSize: '16px',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}
      />
      <span style={{
        position: 'absolute',
        right: '15px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#7b1fa2',
        fontSize: '18px'
      }}>
        🔍
      </span>
    </div>
  );
};

export default SearchBar;