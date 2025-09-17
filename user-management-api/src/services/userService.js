import pool from "../config/db.js";

export const getAllUsers = async () => {
  const [rows] = await pool.query("SELECT * FROM users");
  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

export const createUser = async (userData) => {
  const { firstName, lastName, email, age, gender, companyName, role, country } = userData;
  const [result] = await pool.query(
    `INSERT INTO users (firstName, lastName, email, age, gender, companyName, role, country)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [firstName, lastName, email, age, gender, companyName, role, country]
  );
  return result.insertId;
};
