/**
 * Health Goal Model
 * Defines the data structure and operations for health goals
 */

class HealthGoal {
  constructor(id, title, category, startDate, description = "", targetValue = null, unit = "", endDate = null, priority = "medium", status = "active", createdAt = new Date(), updatedAt = new Date()) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.category = category;
    this.targetValue = targetValue;
    this.unit = unit;
    this.startDate = new Date(startDate);
    this.endDate = endDate ? new Date(endDate) : null;
    this.priority = priority;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  /**
   * Convert model to plain object (for JSON response)
   */
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      category: this.category,
      targetValue: this.targetValue,
      unit: this.unit,
      startDate: this.startDate.toISOString(),
      endDate: this.endDate ? this.endDate.toISOString() : null,
      priority: this.priority,
      status: this.status,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }

  /**
   * Update goal properties
   */
  update(data) {
    if (data.title) this.title = data.title;
    if (data.description !== undefined) this.description = data.description;
    if (data.category) this.category = data.category;
    if (data.targetValue !== undefined) this.targetValue = data.targetValue;
    if (data.unit !== undefined) this.unit = data.unit;
    if (data.startDate) this.startDate = new Date(data.startDate);
    if (data.endDate !== undefined) this.endDate = data.endDate ? new Date(data.endDate) : null;
    if (data.priority) this.priority = data.priority;
    if (data.status) this.status = data.status;
    this.updatedAt = new Date();
  }
}

module.exports = HealthGoal;
