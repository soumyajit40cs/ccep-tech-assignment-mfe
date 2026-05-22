const database = require('../database');

module.exports = function statsSummary(req, res) {
  try {
    const goals = database.findAll();
    const categories = {};
    const statuses = {};

    goals.forEach(goal => {
      categories[goal.category] = (categories[goal.category] || 0) + 1;
      statuses[goal.status] = (statuses[goal.status] || 0) + 1;
    });

    res.status(200).json({
      success: true,
      data: {
        totalGoals: goals.length,
        byCategory: categories,
        byStatus: statuses,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};