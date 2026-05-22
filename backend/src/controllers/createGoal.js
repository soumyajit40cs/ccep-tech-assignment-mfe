const { v4: uuid } = require('uuid');
const HealthGoal = require('../models');
const database = require('../database');
const { validateHealthGoal } = require('../validation');

module.exports = function createGoal(req, res) {
  try {
    const { error, value } = validateHealthGoal(req.body);

    if (error) {
      const errorMessages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));
      return res.status(400).json({ success: false, errors: errorMessages });
    }

    const id = uuid();
    const goal = new HealthGoal(
      id,
      value.title,
      value.category,
      value.startDate,
      value.description,
      value.targetValue,
      value.unit,
      value.endDate,
      value.priority,
      value.status
    );

    database.create(goal);

    res.status(201).json({
      success: true,
      message: 'Health goal created successfully',
      data: goal.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};