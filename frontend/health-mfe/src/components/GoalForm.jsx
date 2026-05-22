import React, { useState } from 'react';

export default function GoalForm({ initialData = null, onSubmit, loading = false, error = null }) {
  const [formData, setFormData] = useState(
    initialData || {
      title: '',
      description: '',
      category: 'fitness',
      targetValue: '',
      unit: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      priority: 'medium',
      status: 'active',
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-error">⚠️ {error}</div>
      )}

      <div className="form-group">
        <label htmlFor="title">Goal Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="E.g., Walk 10,000 steps daily"
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your health goal..."
          disabled={loading}
        />
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="fitness">Fitness</option>
            <option value="nutrition">Nutrition</option>
            <option value="mental-health">Mental Health</option>
            <option value="sleep">Sleep</option>
            <option value="hydration">Hydration</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label htmlFor="targetValue">Target Value</label>
          <input
            type="number"
            id="targetValue"
            name="targetValue"
            value={formData.targetValue}
            onChange={handleChange}
            placeholder="E.g., 10000"
            step="0.01"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="unit">Unit</label>
          <input
            type="text"
            id="unit"
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            placeholder="E.g., steps, calories, hours"
            disabled={loading}
          />
        </div>
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label htmlFor="startDate">Start Date *</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End Date</label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
      </div>

      {initialData && (
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      )}

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? '⏳ Saving...' : initialData ? '✏️ Update Goal' : '➕ Create Goal'}
      </button>
    </form>
  );
}