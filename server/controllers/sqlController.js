const { pool } = require('../config/pgdb');
const QuestionStruct = require('../models/QuestionStruct');
const { v4: uuidv4 } = require('uuid');  

const escapeIdentifier = (id) => `"${id.replace(/"/g, '""')}"`;

 
const executeSqlQuery = async (req, res) => {
  const { assignmentId, userQuery } = req.body;
  const userId = req.user.id;  

  if (!assignmentId || !userQuery) {
    return res.status(400).json({ message: 'Assignment ID and user query are required.' });
  }

  let client;
  let schemaName;

  try {
     
    const assignment = await QuestionStruct.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found.' });
    }

     
    client = await pool.connect();
    schemaName = `workspace_${userId.replace(/[^a-zA-Z0-9]/g, '')}_${uuidv4().replace(/\-/g, '')}`; // Generate unique schema name
    
    await client.query(`CREATE SCHEMA IF NOT EXISTS ${escapeIdentifier(schemaName)};`);
    await client.query(`SET search_path TO ${escapeIdentifier(schemaName)};`);

     
    for (const table of assignment.sampleTables) {
      const escapedTableName = escapeIdentifier(table.tableName);
      const columnsDef = table.columns.map(col => 
        `${escapeIdentifier(col.columnName)} ${col.dataType}`
      ).join(', ');
      await client.query(`CREATE TABLE ${escapedTableName} (${columnsDef});`);

      if (table.rows && table.rows.length > 0) {
        const columnNames = table.columns.map(col => escapeIdentifier(col.columnName)).join(', ');
        const valuePlaceholders = table.rows.map((_, index) => 
          `(${table.columns.map((_, colIndex) => `$${index * table.columns.length + colIndex + 1}`).join(', ')})`
        ).join(', ');
        
        const values = [];
        table.rows.forEach(row => {
          table.columns.forEach(col => {
            values.push(row[col.columnName]);
          });
        });

        await client.query(`INSERT INTO ${escapedTableName} (${columnNames}) VALUES ${valuePlaceholders};`, values);
      }
    }

     
    if (!userQuery.trim().toLowerCase().startsWith('select')) {
      return res.status(403).json({ message: 'Only SELECT queries are allowed.' });
    }
     
     
    const result = await client.query(userQuery);

     
    const isCorrect = JSON.stringify(result.rows) === JSON.stringify(assignment.expectedOutput.value);

    res.json({
      success: true,
      queryResult: result.rows,
      isCorrect: isCorrect,
      message: isCorrect ? 'Query executed successfully and output matches expected.' : 'Query executed successfully, but output does not match expected.',
       
    });

  } catch (error) {
    console.error('SQL Execution Error:', error);
    res.status(500).json({ message: 'SQL query execution failed', error: error.message });
  } finally {
    
    if (client && schemaName) {
      try {
        await client.query(`DROP SCHEMA ${escapeIdentifier(schemaName)} CASCADE;`);
        client.release();
        console.log(`Schema ${schemaName} dropped.`);
      } catch (cleanupError) {
        console.error(`Error dropping schema ${schemaName}: ${cleanupError.message}`);
      }
    } else if (client) {
      client.release();
    }
  }
};

module.exports = {
  executeSqlQuery,
};

