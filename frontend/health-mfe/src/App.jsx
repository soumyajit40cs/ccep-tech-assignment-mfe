
import React, { useState, useEffect } from 'react';
import {
  GoalForm,
  GoalCard,
  StatsPanel,
  Alert,
  Modal,
  Pagination,
} from './components';
import { useHealthGoals, useStatistics } from './hooks';
import './styles/global.css';

export default function App() {
  // State management
  const { goals, loading, error, pagination, loadGoals, createGoal, updateGoal, deleteGoal, patchGoal } =
    useHealthGoals();
  const { stats, refetch: refreshStats } = useStatistics();

  // UI state
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [filters, setFilters] = useState({});
  const [alert, setAlert] = useState({ type: 'info', message: '' });

  // Initial load
  useEffect(() => {
    loadGoals(1, filters);
  }, []);

  // Handle create/update
  const handleFormSubmit = async (formData) => {
    try {
      if (editingGoal) {
        await updateGoal(editingGoal.id, formData);
        setAlert({ type: 'success', message: '✓ Goal updated successfully!' });
      } else {
        await createGoal(formData);
        setAlert({ type: 'success', message: '✓ Goal created successfully!' });
      }
      setShowModal(false);
      setEditingGoal(null);
      refreshStats();
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteGoal(id);
      setAlert({ type: 'success', message: '✓ Goal deleted successfully!' });
      refreshStats();
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  };

  // Handle status change
  const handleStatusChange = async (id, newStatus) => {
    try {
      await patchGoal(id, { status: newStatus });
      setAlert({
        type: 'success',
        message: `✓ Goal marked as ${newStatus}!`,
      });
      refreshStats();
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  };

  // Handle filters
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    if (!value) delete newFilters[name];
    setFilters(newFilters);
    loadGoals(1, newFilters);
  };

  const handlePageChange = (page) => {
    loadGoals(page, filters);
  };

  // Open edit modal
  const openEditModal = (goal) => {
    setEditingGoal(goal);
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setEditingGoal(null);
  };

  return (
    <div>
      <div className="header">
        <h1>🎯 Health Goals Tracker</h1>
        <p>Create, manage, and track your health and wellness goals</p>
      </div>

      <div className="container">
        {/* Alert */}
        {alert.message && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert({ type: 'info', message: '' })}
          />
        )}

        {/* Statistics */}
        {stats && <StatsPanel stats={stats} />}

        {/* Filters and Actions */}
        <div className="card mb-3">
          <div className="flex-between gap-2" style={{ flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flex: 1 }}>
              <div style={{ minWidth: '200px' }}>
                <label htmlFor="category-filter">Category:</label>
                <select
                  id="category-filter"
                  name="category"
                  value={filters.category || ''}
                  onChange={handleFilterChange}
                >
                  <option value="">All Categories</option>
                  <option value="fitness">Fitness</option>
                  <option value="nutrition">Nutrition</option>
                  <option value="mental-health">Mental Health</option>
                  <option value="sleep">Sleep</option>
                  <option value="hydration">Hydration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div style={{ minWidth: '200px' }}>
                <label htmlFor="status-filter">Status:</label>
                <select
                  id="status-filter"
                  name="status"
                  value={filters.status || ''}
                  onChange={handleFilterChange}
                >
                  <option value="">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="paused">Paused</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              ➕ New Goal
            </button>
          </div>
        </div>

        {/* Create/Edit Modal */}
        {showModal && (
          <Modal
            title={editingGoal ? '✏️ Edit Goal' : '➕ Create New Goal'}
            onClose={closeModal}
          >
            <GoalForm
              initialData={editingGoal}
              onSubmit={handleFormSubmit}
              loading={loading}
              error={error}
            />
          </Modal>
        )}

        {/* Goals List */}
        <div>
          {loading && !goals.length ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading goals...</p>
            </div>
          ) : goals.length > 0 ? (
            <>
              <div style={{ marginBottom: '1rem', color: '#666' }}>
                Showing {goals.length} of {pagination.total} goals
              </div>
              <div className="grid">
                {goals.map(goal => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onEdit={openEditModal}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
              <Pagination pagination={pagination} onPageChange={handlePageChange} />
            </>
          ) : (
            <div className="card">
              <div className="empty-state">
                <div className="empty-state-icon">🎯</div>
                <h3>No goals yet</h3>
                <p>Start by creating your first health goal!</p>
                <button className="btn btn-primary mt-3" onClick={() => setShowModal(true)}>
                  ➕ Create Goal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
