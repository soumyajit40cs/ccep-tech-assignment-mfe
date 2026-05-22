/**
 * Database Layer
 * Abstracts data persistence - uses in-memory store for development
 * Can be easily swapped for MongoDB, PostgreSQL, etc.
 */

const HealthGoal = require("./models");

class Database {
  constructor() {
    // In-memory store simulating NoSQL database
    this.store = {};
  }

  /**
   * Create a new health goal
   * @param {HealthGoal} goal - Goal object to store
   * @returns {HealthGoal} Created goal
   */
  create(goal) {
    this.store[goal.id] = goal;
    return goal;
  }

  /**
   * Find goal by ID
   * @param {string} id - Goal ID
   * @returns {HealthGoal|null} Goal object or null if not found
   */
  findById(id) {
    return this.store[id] || null;
  }

  /**
   * Find all goals
   * @returns {HealthGoal[]} Array of all goals
   */
  findAll() {
    return Object.values(this.store);
  }

  /**
   * Find goals by category
   * @param {string} category - Goal category
   * @returns {HealthGoal[]} Array of goals in that category
   */
  findByCategory(category) {
    return Object.values(this.store).filter(goal => goal.category === category);
  }

  /**
   * Find goals by status
   * @param {string} status - Goal status
   * @returns {HealthGoal[]} Array of goals with that status
   */
  findByStatus(status) {
    return Object.values(this.store).filter(goal => goal.status === status);
  }

  /**
   * Update a goal
   * @param {string} id - Goal ID
   * @param {object} data - Data to update
   * @returns {HealthGoal|null} Updated goal or null if not found
   */
  update(id, data) {
    const goal = this.store[id];
    if (!goal) return null;
    goal.update(data);
    return goal;
  }

  /**
   * Delete a goal
   * @param {string} id - Goal ID
   * @returns {boolean} True if deleted, false if not found
   */
  delete(id) {
    if (this.store[id]) {
      delete this.store[id];
      return true;
    }
    return false;
  }

  /**
   * Count total goals
   * @returns {number} Total number of goals
   */
  count() {
    return Object.keys(this.store).length;
  }

  /**
   * Clear all data (useful for testing)
   */
  clear() {
    this.store = {};
  }

  /**
   * Get paginated results
   * @param {number} page - Page number (1-indexed)
   * @param {number} limit - Items per page
   * @returns {object} Object with items, total, page, and pages
   */
  getPaginated(page = 1, limit = 10) {
    const all = this.findAll();
    const total = all.length;
    const pages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const items = all.slice(start, start + limit);

    return {
      items,
      total,
      page,
      pages,
      limit
    };
  }
}

// Export singleton instance
module.exports = new Database();
