
const router = require("express").Router();
const {
  listGoals,
  getGoal,
  createGoal,
  updateGoal,
  patchGoal,
  deleteGoal,
  statsSummary,
} = require("./controllers");

router.get('/', listGoals);

router.get('/:id', getGoal);

router.post('/', createGoal);

router.put('/:id', updateGoal);

router.patch('/:id', patchGoal);

router.delete('/:id', deleteGoal);

router.get('/stats/summary', statsSummary);

module.exports = router;
