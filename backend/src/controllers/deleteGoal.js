const database = require('../database');

module.exports = function deleteGoal(req, res) {
  try {
    const deleted = database.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Health goal not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};