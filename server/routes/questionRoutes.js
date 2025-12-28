const express = require('express');
const { getQuestions, getQuestionById } = require('../controllers/questionController');
const { protect } = require('../middleware/authMiddleware'); // Assuming we'll use auth for questions
const router = express.Router();

router.get('/', protect, getQuestions);
router.get('/:id', protect, getQuestionById);

module.exports = router;

