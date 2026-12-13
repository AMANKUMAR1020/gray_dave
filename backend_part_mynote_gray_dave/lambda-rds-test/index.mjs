import mysql from 'mysql2/promise';

export const handler = async (event) => {
  try {
    const conn = await mysql.createConnection({
      host: "database-1.crgu2scqe8vd.eu-north-1.rds.amazonaws.com",
      user: "admin",
      password: "aman1020",
      database: "mysql"
    });

    const [rows] = await conn.execute('SELECT 1 AS test');
    await conn.end();

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Connection successful", result: rows })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Connection failed", error: err.message })
    };
  }
};
