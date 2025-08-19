const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const authenticate = require('../middleware/auth'); 

router.post('/', authenticate, noteController.addNote);
router.get('/:applicationId', authenticate, noteController.getNotes);

module.exports = router;