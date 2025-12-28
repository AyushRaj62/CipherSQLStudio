const express = require('express');
const cors = require('cors');
const connectMongoDB = require('./config/db');
const { connectPgDB } = require('./config/pgdb');
const authRoutes = require('./routes/authRoutes');
const questionRoutes = require('./routes/questionRoutes');
const sqlRoutes = require('./routes/sqlRoutes');
const hintRoutes = require('./routes/hintRoutes');

connectMongoDB();
connectPgDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/sql', sqlRoutes);
app.use('/api/hint', hintRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

module.exports = app;

