import dotenv from 'dotenv';
dotenv.config()

import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({

  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: String(process.env.DB_PASSWORD), 
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),         
});


// verifica base conectada
export const checkDB = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ DB connected");
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
  }
};