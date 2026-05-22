const database = require('../database');

module.exports = function listGoals(req, res) {
  try {
    const { page = 1, limit = 10, category, status } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    if (isNaN(pageNum) || pageNum < 1) {
      return res.status(400).json({ success: false, error: 'Page must be a positive number' });
    }
    if (isNaN(limitNum) || limitNum < 1) {
      return res.status(400).json({ success: false, error: 'Limit must be a positive number' });
    }

    let goals = database.findAll();

    if (category) {
      goals = goals.filter(g => g.category === category);
    }
    if (status) {
      goals = goals.filter(g => g.status === status);
    }

    const total = goals.length;
    const pages = Math.ceil(total / limitNum);
    const start = (pageNum - 1) * limitNum;
    const items = goals.slice(start, start + limitNum).map(g => g.toJSON());

    res.status(200).json({
      success: true,
      data: items,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};