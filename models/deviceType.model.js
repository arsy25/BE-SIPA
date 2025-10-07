const { pool } = require('../config');

const createDeviceType = async ({ type_name, description }) => {
  const [result] = await pool.query(
    `INSERT INTO tb_device_types (type_name, description) VALUES (?, ?)`,
    [type_name, description]
  );
  return result.insertId;
};

const getDeviceTypes = async () => {
  const [rows] = await pool.query(`SELECT * FROM tb_device_types`);
  return rows;
};

const getDeviceTypeById = async (id_device_types) => {
  const [rows] = await pool.query(`SELECT * FROM tb_device_types WHERE id_device_types = ?`, [id_device_types]);
  return rows[0];
};

const updateDeviceType = async (id_device_types, { type_name, description }) => {
  const [result] = await pool.query(
    `UPDATE tb_device_types SET type_name = ?, description = ? WHERE id_device_types = ?`,
    [type_name, description, id_device_types]
  );
  return result.affectedRows;
};

const deleteDeviceType = async (id_device_types) => {
  const [result] = await pool.query(`DELETE FROM tb_device_types WHERE id_device_types = ?`, [id_device_types]);
  return result.affectedRows;
};

module.exports = {
  createDeviceType,
  getDeviceTypes,
  getDeviceTypeById,
  updateDeviceType,
  deleteDeviceType,
};
