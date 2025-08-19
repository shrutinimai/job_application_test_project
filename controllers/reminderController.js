const { Reminder, Application } = require('../models');

exports.createReminder = async (req, res) => {
  try {
    const { applicationId, reminderDate, message } = req.body;
    const r = await Reminder.create({
      userId: req.user.id,
      applicationId,
      reminderDate,
      message
    });
    res.json(r);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.findAll({ where: { userId: req.user.id }, include: [Application] });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
