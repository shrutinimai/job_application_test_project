const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const authenticate = require('../middleware/auth'); 

router.post('/', authenticate, companyController.createCompany);
router.get('/', authenticate, companyController.getCompanies);

module.exports = router;