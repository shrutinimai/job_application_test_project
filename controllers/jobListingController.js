const { JobListing, Company } = require('../models');

exports.createJobListing = async (req, res) => {
  try {
    const jl = await JobListing.create({ ...req.body, userId: req.user.id });
    res.json(jl);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getJobListings = async (req, res) => {
  try {
    const list = await JobListing.findAll({ where: { userId: req.user.id }, include: [Company] });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
