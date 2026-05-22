import React, { useState } from 'react';

export default function GoalCard({ goal, onEdit, onDelete, onStatusChange }) {
  const [showActions, setShowActions] = useState(false);

  const getStatusBadgeClass = (status) => {
    return `badge badge-status-${status}`;
  };

  const getPriorityBadgeClass = (priority) => {
    return `badge badge-priority-${priority}`;
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{goal.title}</h3>
          <div className="mt-2" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-category">{goal.category}</span>
            <span className={getStatusBadgeClass(goal.status)}>{goal.status}</span>
            {goal.priority && (
              <span className={getPriorityBadgeClass(goal.priority)}>{goal.priority} priority</span>
            )}
          </div>
        </div>
        <button className="btn btn-secondary btn-small" onClick={() => setShowActions(!showActions)}>⋮</button>
      </div>

      {goal.description && <p className="card-description">{goal.description}</p>}

      {goal.targetValue && (
        <p style={{ color: '#666', marginBottom: '0.5rem' }}>
          📊 Target: <strong>{goal.targetValue} {goal.unit || 'units'}</strong>
        </p>
      )}

      <p style={{ color: '#999', fontSize: '0.85rem' }}>
        📅 {new Date(goal.startDate).toLocaleDateString()}{goal.endDate && ` - ${new Date(goal.endDate).toLocaleDateString()}`}
      </p>

      {showActions && (
        <div className="btn-group mt-3">
          {goal.status !== 'completed' && (
            <button className="btn btn-success btn-small" onClick={() => { onStatusChange(goal.id, 'completed'); setShowActions(false); }}>✓ Complete</button>
          )}

          {goal.status === 'active' && (
            <button className="btn btn-warning btn-small" onClick={() => { onStatusChange(goal.id, 'paused'); setShowActions(false); }}>⏸ Pause</button>
          )}

          <button className="btn btn-primary btn-small" onClick={() => { onEdit(goal); setShowActions(false); }}>✏️ Edit</button>

          <button className="btn btn-danger btn-small" onClick={() => { if (window.confirm('Are you sure you want to delete this goal?')) { onDelete(goal.id); } setShowActions(false); }}>🗑️ Delete</button>
        </div>
      )}
    </div>
  );
}