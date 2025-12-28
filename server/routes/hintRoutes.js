const express = require('express');
const { getHint } = require('../controllers/hintController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, getHint);  

module.exports = router;

 