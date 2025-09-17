import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function migrate() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
  });

  try {
    // Create table if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        firstName VARCHAR(50) NOT NULL,
        lastName VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        age INT,
        gender ENUM('male','female','other'),
        companyName VARCHAR(100),
        role VARCHAR(100),
        country VARCHAR(100),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Table 'users' is ready.");

    // Insert example data
    const sampleData = [
      ['John', 'Doe', 'john.doe@example.com', 30, 'male', 'Google', 'Software Engineer', 'USA'],
      ['Jane', 'Smith', 'jane.smith@example.com', 28, 'female', 'Amazon', 'Designer', 'Canada'],
      ['Alice', 'Johnson', 'alice.johnson@example.com', 35, 'female', 'Microsoft', 'Project Manager', 'UK'],
      ['Bob', 'Brown', 'bob.brown@example.com', 40, 'male', 'Facebook', 'Data Scientist', 'USA'],
      ['Charlie', 'Davis', 'charlie.davis@example.com', 25, 'male', 'Netflix', 'QA Engineer', 'Germany'],
      ['Eva', 'Martinez', 'eva.martinez@example.com', 32, 'female', 'Apple', 'UX Designer', 'France'],
      ['Frank', 'Wilson', 'frank.wilson@example.com', 29, 'male', 'Tesla', 'DevOps Engineer', 'USA'],
      ['Grace', 'Lee', 'grace.lee@example.com', 27, 'female', 'Spotify', 'Product Manager', 'Sweden'],
      ['Henry', 'Kim', 'henry.kim@example.com', 31, 'male', 'Airbnb', 'Software Engineer', 'South Korea'],
      ['Isabella', 'Garcia', 'isabella.garcia@example.com', 26, 'female', 'Uber', 'Data Analyst', 'Spain']
    ];

    for (const user of sampleData) {
      await pool.query(
        `INSERT IGNORE INTO users (firstName, lastName, email, age, gender, companyName, role, country)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        user
      );
    }

    console.log("✅ Sample data inserted successfully.");
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error("❌ Migration failed:", err.message);
    process.exit(1);
  }
}

// Run migration
migrate();
