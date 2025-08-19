const { Note } = require('../models');

exports.addNote = async (req, res) => {
  try {
    const { applicationId, content } = req.body;
    const note = await Note.create({ userId: req.user.id, applicationId, content });
    res.json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.findAll({ where: { userId: req.user.id, applicationId: req.params.appId } });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
