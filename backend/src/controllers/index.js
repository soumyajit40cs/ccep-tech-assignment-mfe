const listGoals = require('./listGoals');
const getGoal = require('./getGoal');
const createGoal = require('./createGoal');
const updateGoal = require('./updateGoal');
const patchGoal = require('./patchGoal');
const deleteGoal = require('./deleteGoal');
const statsSummary = require('./statsSummary');

module.exports = {
  listGoals,
  getGoal,
  createGoal,
  updateGoal,
  patchGoal,
  deleteGoal,
  statsSummary,
};