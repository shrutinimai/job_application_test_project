const { Company } = require('../models');

exports.createCompany = async (req, res) => {
  try {
    const company = await Company.create({ ...req.body, userId: req.user.id });
    res.json(company);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCompanies = async (req, res) => {
  try {
    const companies = await Company.findAll({ where: { userId: req.user.id } });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
