import bcrypt from "bcrypt";
import db from "#db/client";

export async function createUser(username, password) {
  const hashed = await bcrypt.hash(password, 10);
  const sql = `
  INSERT INTO users
    (username, password)
  VALUES
    ($1, $2)
  RETURNING *
  `;
  const {
    rows: [user],
  } = await db.query(sql, [username, hashed]);
  return user;
}

export async function getUserByUsernameAndPassword(username, password) {
  const sql = `
  SELECT *
  FROM users
  WHERE username = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [username]);
  if (!user) return;

  const matches = await bcrypt.compare(password, user.password);
  if (!matches) return;

  return user;
}

export async function getUserById(id) {
  const sql = `
  SELECT *
  FROM users
  WHERE id = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [id]);
  return user;
}
