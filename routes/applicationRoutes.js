const express = require('express');
const router = express.Router();
const appController = require('../controllers/applicationController');
const authenticate = require('../middleware/auth'); // FIX: Correct import
const upload = require('../middleware/upload');

router.post('/', authenticate, appController.createApplication);
router.get('/', authenticate, appController.getApplications);
router.get('/:id', authenticate, appController.getApplicationById);
router.put('/:id', authenticate, appController.updateApplication);
router.delete('/:id', authenticate, appController.deleteApplication);
router.post('/:id/attachments', authenticate, upload.single('file'), appController.uploadAttachment);

module.exports = router;