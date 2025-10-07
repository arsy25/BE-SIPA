const { pool } = require('../config');

const createUser = async ({ name, email, username, phone, password, role }) => {
  const [result] = await pool.query(
    `INSERT INTO tb_users (name, email, username, phone, password, role) VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, username, phone, password, role]
  );
  return result.insertId;
};

const findUserByIdentifier = async (identifier) => {
  const [rows] = await pool.query(
    `SELECT * FROM tb_users WHERE username = ? OR email = ? OR phone = ? LIMIT 1`,
    [identifier, identifier, identifier]
  );
  return rows[0];
};

const countUsersWithUserRole = async () => {
  const [[{ count }]] = await pool.query(
    `SELECT COUNT(*) as count FROM tb_users WHERE role = 'user'`
  );
  return count;
};

const getUserById = async (id_user) => {
  const [rows] = await pool.query(`SELECT * FROM tb_users WHERE id_user = ?`, [id_user]);
  return rows[0];
};

const updateUserPassword = async (id_user, hashedPassword) => {
  const [result] = await pool.query(
    `UPDATE tb_users SET password = ? WHERE id_user = ?`,
    [hashedPassword, id_user]
  );
  return result.affectedRows;
};

const updateUser = async (id_user, { name, email, username, phone, role }) => {
  const [result] = await pool.query(
    `UPDATE tb_users SET name = ?, email = ?, username = ?, phone = ?, role = ? WHERE id_user = ?`,
    [name, email, username, phone, role, id_user]
  );
  return result.affectedRows;
};

const deleteUser = async (id_user) => {
  const [result] = await pool.query(`DELETE FROM tb_users WHERE id_user = ?`, [id_user]);
  return result.affectedRows;
};

const getUsers = async () => {
  const [rows] = await pool.query(`SELECT * FROM tb_users`);
  return rows;
};

module.exports = {
  createUser,
  findUserByIdentifier,
  countUsersWithUserRole,
  getUserById,
  updateUserPassword,
  updateUser,
  deleteUser,
  getUsers,
};
