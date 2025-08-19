const { Application, Attachment, Note, Company, JobListing } = require('../models');
const path = require('path');

exports.createApplication = async (req, res) => {
  try {
    const { companyId, jobListingId, companyName, jobTitle, applicationDate, status, notes } = req.body;
    const app = await Application.create({
      userId: req.user.id,
      companyId,
      jobListingId,
      companyName,
      jobTitle,
      applicationDate,
      status,
      notes
    });
    res.json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const apps = await Application.findAll({
      where: { userId: req.user.id },
      include: [Company, JobListing, Note, Attachment]
    });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getApplicationById = async (req, res) => {
  try {
    const app = await Application.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [Company, JobListing, Note, Attachment]
    });
    if (!app) return res.status(404).json({ error: 'Not found' });
    res.json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateApplication = async (req, res) => {
  try {
    const app = await Application.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!app) return res.status(404).json({ error: 'Not found' });
    await app.update(req.body);
    res.json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteApplication = async (req, res) => {
  try {
    const app = await Application.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!app) return res.status(404).json({ error: 'Not found' });
    await app.destroy();
    res.json({ message: 'Application deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.uploadAttachment = async (req, res) => {
  try {
    const app = await Application.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!app) return res.status(404).json({ error: 'Application not found' });

    const file = req.file;
    const att = await Attachment.create({
      applicationId: app.id,
      filePath: file.path,
      fileType: path.extname(file.originalname)
    });
    res.json(att);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
