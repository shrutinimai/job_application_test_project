const express = require('express');
const router = express.Router();
const jlController = require('../controllers/jobListingController');
const authenticate = require('../middleware/auth'); 

router.post('/', authenticate, jlController.createJobListing);
router.get('/', authenticate, jlController.getJobListings);

module.exports = router;