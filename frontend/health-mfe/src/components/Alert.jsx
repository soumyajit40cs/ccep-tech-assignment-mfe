import React from 'react';

export default function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <span style={{ flex: 1 }}>{message}</span>
      {onClose && (
        <button className="btn btn-small" onClick={onClose} style={{ background: 'transparent', padding: 0 }}>✕</button>
      )}
    </div>
  );
}