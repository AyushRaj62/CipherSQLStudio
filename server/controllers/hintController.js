const { GoogleGenerativeAI } = require('@google/generative-ai');
const QuestionStruct = require('../models/QuestionStruct');

 
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

 
const getHint = async (req, res) => {
  const { assignmentId } = req.body;

  if (!assignmentId) {
    return res.status(400).json({ message: 'Assignment ID is required to get a hint.' });
  }

  try {
    const assignment = await QuestionStruct.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found.' });
    }

    const prompt = `You are an SQL tutor. Provide a conceptual hint for the following SQL question. DO NOT provide the full SQL query or direct solutions. Focus on SQL concepts, common pitfalls, and what to think about to solve the problem.

Question Title: ${assignment.title}
Question Description: ${assignment.description}
SQL Question: ${assignment.question}
Sample Tables: ${JSON.stringify(assignment.sampleTables)}

Hint:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const hint = response.text();

    res.status(200).json({ hint });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ message: 'Failed to generate hint.', error: error.message });
  }
};

module.exports = { getHint };

