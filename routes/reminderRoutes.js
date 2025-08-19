const express = require('express');
const router = express.Router();
const reminderController = require('../controllers/reminderController');
const authenticate = require('../middleware/auth'); 
router.post('/', authenticate, reminderController.createReminder);
router.get('/', authenticate, reminderController.getReminders);

module.exports = router;