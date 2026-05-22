const database = require('../database');
const { validateUpdateHealthGoal } = require('../validation');

module.exports = function patchGoal(req, res) {
  try {
    const goal = database.findById(req.params.id);
    if (!goal) {
      return res.status(404).json({ success: false, error: 'Health goal not found' });
    }

    const { error, value } = validateUpdateHealthGoal(req.body);
    if (error) {
      const errorMessages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));
      return res.status(400).json({ success: false, errors: errorMessages });
    }

    const updateData = Object.keys(value).reduce((acc, key) => {
      if (value[key] !== undefined) {
        acc[key] = value[key];
      }
      return acc;
    }, {});

    database.update(req.params.id, updateData);
    const updatedGoal = database.findById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Health goal updated successfully',
      data: updatedGoal.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};