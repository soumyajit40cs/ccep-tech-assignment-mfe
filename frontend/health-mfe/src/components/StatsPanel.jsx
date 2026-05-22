import React from 'react';

export default function StatsPanel({ stats }) {
  if (!stats) return null;

  return (
    <div className="card">
      <h3 className="card-title mb-3">📊 Statistics</h3>
      <div className="grid">
        <div style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>{stats.totalGoals}</div>
          <div style={{ color: '#999', marginTop: '0.5rem' }}>Total Goals</div>
        </div>

        {Object.entries(stats.byCategory || {}).map(([category, count]) => (
          <div key={category} style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#764ba2' }}>{count}</div>
            <div style={{ color: '#999', marginTop: '0.5rem', textTransform: 'capitalize' }}>{category}</div>
          </div>
        ))}
      </div>

      <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>By Status:</h4>
      <div className="grid">
        {Object.entries(stats.byStatus || {}).map(([status, count]) => (
          <div key={status} style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4caf50' }}>{count}</div>
            <div style={{ color: '#999', marginTop: '0.5rem', textTransform: 'capitalize' }}>{status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}