const mongoose = require('mongoose');

const columnSchema = mongoose.Schema({
  columnName: { type: String, required: true },
  dataType: { type: String, required: true },
});

const sampleTableSchema = mongoose.Schema({
  tableName: { type: String, required: true },
  columns: [columnSchema],
  rows: { type: mongoose.Schema.Types.Mixed, required: true },  
});

const expectedOutputSchema = mongoose.Schema({
  type: {
    type: String,
    enum: ['table', 'single_value', 'count', 'column'],
    required: true,
  },
  value: { type: mongoose.Schema.Types.Mixed, required: true }, 
});

const questionStructSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },  
    question: { type: String, required: true },
    sampleTables: [sampleTableSchema],
    expectedOutput: expectedOutputSchema,
  },
  {
    timestamps: true,
  }
);

const QuestionStruct = mongoose.model('QuestionStruct', questionStructSchema);

module.exports = QuestionStruct;

