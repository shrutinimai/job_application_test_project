const { Application } = require('../models');
const { Op } = require('sequelize');

exports.getStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const total = await Application.count({ where: { userId } });
    const byStatus = await Application.findAll({
      where: { userId },
      attributes: ['status', [Application.sequelize.fn('COUNT', '*'), 'count']],
      group: ['status']
    });
    res.json({ total, byStatus });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
