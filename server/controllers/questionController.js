const QuestionStruct = require('../models/QuestionStruct');
 
const getQuestions = async (req, res) => {
  try {
    const questions = await QuestionStruct.find({});
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 
const getQuestionById = async (req, res) => {
  try {
    const question = await QuestionStruct.findById(req.params.id);
    if (question) {
      res.status(200).json(question);
    } else {
      res.status(404).json({ message: 'Question not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getQuestions,
  getQuestionById,
};

