import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DB_CONN_URL,
});

export const db = pool;
