const { pool } = require('../config');

const createDeviceLog = async ({ mac_address, log_type, log_value }) => {
  const [result] = await pool.query(
    `INSERT INTO tb_device_logs (mac_address, log_type, log_value) VALUES (?, ?, ?)`,
    [mac_address, log_type, JSON.stringify(log_value)]
  );
  return result.insertId;
};

const getDeviceLogs = async () => {
  const [rows] = await pool.query(`SELECT * FROM tb_device_logs`);
  return rows;
};

const getDeviceLogById = async (id_device_logs) => {
  const [rows] = await pool.query(`SELECT * FROM tb_device_logs WHERE id_device_logs = ?`, [id_device_logs]);
  return rows[0];
};

const updateDeviceLog = async (id_device_logs, { log_type, log_value }) => {
  const [result] = await pool.query(
    `UPDATE tb_device_logs SET log_type = ?, log_value = ? WHERE id_device_logs = ?`,
    [log_type, JSON.stringify(log_value), id_device_logs]
  );
  return result.affectedRows;
};

const deleteDeviceLog = async (id_device_logs) => {
  const [result] = await pool.query(`DELETE FROM tb_device_logs WHERE id_device_logs = ?`, [id_device_logs]);
  return result.affectedRows;
};

const deleteLogsByMacAddress = async (mac_address) => {
  const [result] = await pool.query(
    `DELETE FROM tb_device_logs WHERE mac_address = ?`,
    [mac_address]
  );
  return result.affectedRows; // jumlah baris yang terhapus
};


const countLogsByMacAddress = async (mac_address) => {
  const [[{ count }]] = await pool.query(
    `SELECT COUNT(*) AS count FROM tb_device_logs WHERE mac_address = ?`,
    [mac_address]
  );
  return count;
};

async function getDeviceLogsByMacAddress(mac_address, limit = 50, offset = 0) {
  const sql = `
    SELECT log_value, created_at
    FROM tb_device_logs
    WHERE mac_address = ?
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `;

  const [rows] = await pool.query(sql, [mac_address, limit, offset]);
  return rows;
}

module.exports = {
  createDeviceLog,
  getDeviceLogs,
  getDeviceLogById,
  updateDeviceLog,
  deleteDeviceLog,
  countLogsByMacAddress,
  getDeviceLogsByMacAddress,
  deleteLogsByMacAddress
};
