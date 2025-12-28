const { Pool } = require('pg');
   
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false  
  }
});

 
pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err.message);
  
});

const connectPgDB = async () => {
  try {
    await pool.connect();
    console.log('PostgreSQL Connected');
  } catch (error) {
    console.error(`Error connecting to PostgreSQL: ${error.message}`);
    console.log('Server will continue without PostgreSQL. SQL execution features will not be available.');
     
  }
};

module.exports = {
  pool,
  connectPgDB
};

