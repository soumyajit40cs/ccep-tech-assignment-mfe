const database = require('../database');

module.exports = function getGoal(req, res) {
  try {
    const goal = database.findById(req.params.id);
    if (!goal) {
      return res.status(404).json({ success: false, error: 'Health goal not found' });
    }
    res.status(200).json({ success: true, data: goal.toJSON() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};