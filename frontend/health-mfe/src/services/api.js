/**
 * API Service Layer
 * Handles all HTTP communication with the backend
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";
const HEALTH_GOALS_ENDPOINT = `${API_BASE_URL}/health-goals`;

/**
 * Generic fetch wrapper with error handling
 */
async function request(endpoint, options = {}) {
  try {
    const { signal, headers = {}, ...rest } = options;
    const response = await fetch(endpoint, {
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      signal,
      ...rest,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const err = new Error(
        errorData.error || errorData.message || `HTTP ${response.status}`,
      );
      err.status = response.status;
      err.data = errorData;
      throw err;
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return { success: true, data: null };
    }

    return await response.json();
  } catch (error) {
    if (error && error.status !== undefined) throw error;
    const err = new Error(error?.message || "Network error");
    err.status = 0;
    err.data = null;
    throw err;
  }
}

/**
 * Health Goals API Methods
 */
export const healthGoalsAPI = {
  /**
   * Get all health goals with pagination and filters
   */
  async getGoals(page = 1, limit = 10, filters = {}) {
    const params = new URLSearchParams({
      page,
      limit,
      ...filters,
    });

    return request(`${HEALTH_GOALS_ENDPOINT}?${params}`);
  },

  /**
   * Get a single health goal by ID
   */
  async getGoal(id) {
    if (!id) throw new Error("Goal ID is required");
    return request(`${HEALTH_GOALS_ENDPOINT}/${id}`);
  },

  /**
   * Create a new health goal
   */
  async createGoal(goalData) {
    if (!goalData.title) throw new Error("Goal title is required");
    if (!goalData.category) throw new Error("Goal category is required");
    if (!goalData.startDate) throw new Error("Goal start date is required");

    return request(HEALTH_GOALS_ENDPOINT, {
      method: "POST",
      body: JSON.stringify(goalData),
    });
  },

  /**
   * Update a health goal (full update)
   */
  async updateGoal(id, goalData) {
    if (!id) throw new Error("Goal ID is required");

    return request(`${HEALTH_GOALS_ENDPOINT}/${id}`, {
      method: "PUT",
      body: JSON.stringify(goalData),
    });
  },

  /**
   * Partially update a health goal
   */
  async patchGoal(id, updates) {
    if (!id) throw new Error("Goal ID is required");

    return request(`${HEALTH_GOALS_ENDPOINT}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    });
  },

  /**
   * Delete a health goal
   */
  async deleteGoal(id) {
    if (!id) throw new Error("Goal ID is required");

    return request(`${HEALTH_GOALS_ENDPOINT}/${id}`, {
      method: "DELETE",
    });
  },

  /**
   * Get health goals statistics
   */
  async getStatistics() {
    return request(`${HEALTH_GOALS_ENDPOINT}/stats/summary`);
  },
};

export default healthGoalsAPI;
