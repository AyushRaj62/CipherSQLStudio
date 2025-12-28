const express = require('express');
const { executeSqlQuery } = require('../controllers/sqlController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/execute', protect, executeSqlQuery);

module.exports = router;

