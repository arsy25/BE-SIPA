const { pool } = require('../config');

const createDeviceRealtimeData = async ({ mac_address, topic, data }) => {
  const [result] = await pool.query(
    `INSERT INTO tb_device_realtime_data (mac_address, topic) VALUES (?, ?)`,
    [mac_address, topic]
  );
  return result.insertId;
};

const upsertDeviceRealtimeData = async ({ mac_address, topic, data }) => {
  // Cek apakah record dengan mac_address sudah ada
  const [existingRows] = await pool.query(
    `SELECT mac_address FROM tb_device_realtime_data WHERE mac_address = ?`,
    [mac_address]
  );

  if (existingRows.length > 0) {
    // Update jika sudah ada
    const [result] = await pool.query(
      `UPDATE tb_device_realtime_data SET topic = ?, data = ? WHERE mac_address = ?`,
      [topic, data, mac_address]
    );
    return result.affectedRows;
  } else {
    // Insert jika belum ada
    const [result] = await pool.query(
      `INSERT INTO tb_device_realtime_data (mac_address, topic, data) VALUES (?, ?, ?)`,
      [mac_address, topic, data]
    );
    return result.insertId;
  }
};


const getDeviceRealtimeData = async () => {
  const [rows] = await pool.query(`SELECT * FROM tb_device_realtime_data`);
  return rows;
};

const getDeviceRealtimeDataById = async (id_device_realtime_data) => {
  const [rows] = await pool.query(
    `SELECT * FROM tb_device_realtime_data WHERE id_device_realtime_data = ?`,
    [id_device_realtime_data]
  );
  return rows[0];
};

const getDeviceRealtimeDataByMacAddress = async (mac_address) => {
  const [rows] = await pool.query(
    `SELECT d.mac_address, d.device_name, rtd.*
     FROM tb_devices d
     INNER JOIN tb_device_realtime_data rtd ON d.mac_address = rtd.mac_address
     WHERE d.mac_address = ?`,
    [mac_address]
  );
  return rows[0];
};


const updateDeviceRealtimeData = async (id_device_realtime_data, { topic, data }) => {
  const [result] = await pool.query(
    `UPDATE tb_device_realtime_data SET topic = ?, data = ? WHERE id_device_realtime_data = ?`,
    [topic, JSON.stringify(data), id_device_realtime_data]
  );
  return result.affectedRows;
};

const deleteDeviceRealtimeData = async (id_device_realtime_data) => {
  const [result] = await pool.query(
    `DELETE FROM tb_device_realtime_data WHERE id_device_realtime_data = ?`,
    [id_device_realtime_data]
  );
  return result.affectedRows;
};

const countDataByUserId = async (user_id) => {
  const [[{ count }]] = await pool.query(
    `SELECT COUNT(drt.id_device_realtime_data) AS count
     FROM tb_device_realtime_data drt
     JOIN tb_devices d ON drt.mac_address = d.mac_address
     WHERE d.user_id = ?`,
    [user_id]
  );
  return count;
};

const countDataByDeviceTypeId = async (device_types_id) => {
  const [[{ count }]] = await pool.query(
    `SELECT COUNT(drt.id_device_realtime_data) AS count
     FROM tb_device_realtime_data drt
     JOIN tb_devices d ON drt.mac_address = d.mac_address
     WHERE d.device_types_id = ?`,
    [device_types_id]
  );
  return count;
};

const countAllDevices = async () => {
  const [[{ count }]] = await pool.query(`SELECT COUNT(*) AS count FROM tb_devices`);
  return count;
};

const getAllTopics = async () => {
  const [rows] = await pool.query(
    'SELECT DISTINCT topic FROM tb_device_realtime_data WHERE topic IS NOT NULL AND topic != ""'
  );
  return rows.map(row => row.topic);
};


module.exports = {
  createDeviceRealtimeData,
  getDeviceRealtimeData,
  getDeviceRealtimeDataById,
  updateDeviceRealtimeData,
  deleteDeviceRealtimeData,
  countDataByUserId,
  countDataByDeviceTypeId,
  countAllDevices,
  getAllTopics,
  upsertDeviceRealtimeData,
  getDeviceRealtimeDataByMacAddress
};
