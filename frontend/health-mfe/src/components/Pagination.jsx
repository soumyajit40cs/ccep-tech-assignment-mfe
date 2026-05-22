import React from 'react';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.pages <= 1) return null;

  const pages = Array.from({ length: pagination.pages }, (_, i) => i + 1);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', margin: '2rem 0' }}>
      <button className="btn btn-secondary" onClick={() => onPageChange(pagination.page - 1)} disabled={pagination.page === 1}>← Prev</button>

      {pages.map(page => (
        <button key={page} className={`btn ${pagination.page === page ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onPageChange(page)}>{page}</button>
      ))}

      <button className="btn btn-secondary" onClick={() => onPageChange(pagination.page + 1)} disabled={pagination.page === pagination.pages}>Next →</button>
    </div>
  );
}