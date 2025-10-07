const { pool } = require('../config');

const createDevice = async ({ mac_address, user_id, device_name, device_types_id, latitude, longitude, status }) => {
  const [result] = await pool.query(
    `INSERT INTO tb_devices (mac_address, user_id, device_name, device_types_id, latitude, longitude, status)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [mac_address, user_id, device_name, device_types_id, latitude, longitude, status]
  );
  return mac_address;
};

const getDeviceByUserId = async (user_id) => {
  const [rows] = await pool.query(`SELECT * FROM tb_devices WHERE user_id = ?`, [user_id]);
  return rows;
};

const getDevices = async () => {
  const [rows] = await pool.query(`SELECT * FROM tb_devices`);
  return rows;
};

const getDeviceByMac = async (mac_address) => {
  const [rows] = await pool.query(
    `SELECT 
       d.mac_address, 
       ud.user_id, 
       d.device_name, 
       d.device_types_id, 
       d.latitude, 
       d.longitude, 
       d.status, 
       d.created_at
     FROM tb_devices d
     LEFT JOIN tb_user_devices ud ON d.mac_address = ud.mac_address
     WHERE d.mac_address = ?`,
    [mac_address]
  );
  return rows[0];
};


const updateDevice = async (mac_address, { user_id, device_name, device_types_id, latitude, longitude, status }) => {
  const [result] = await pool.query(
    `UPDATE tb_devices SET user_id = ?, device_name = ?, device_types_id = ?, latitude = ?, longitude = ?, status = ? WHERE mac_address = ?`,
    [user_id, device_name, device_types_id, latitude, longitude, status, mac_address]
  );
  return result.affectedRows;
};

const deleteDevice = async (mac_address) => {
  const [result] = await pool.query(`DELETE FROM tb_devices WHERE mac_address = ?`, [mac_address]);
  return result.affectedRows;
};

const countDevicesOnline = async () => {
  const [[{ count }]] = await pool.query(`SELECT COUNT(*) AS count FROM tb_devices WHERE status = 'online'`);
  return count;
};

const getDevicesWithRealtime = async (user_id) => {
  const [rows] = await pool.query(`
    SELECT DISTINCT d.*, r.topic, r.data
    FROM tb_devices d
    LEFT JOIN tb_device_realtime_data r ON d.mac_address = r.mac_address
    LEFT JOIN tb_user_devices ud ON d.mac_address = ud.mac_address
    WHERE d.user_id = ? OR ud.user_id = ?
  `, [user_id, user_id]);
  return rows;
};

const getDevicesWithAllRealtimecuy = async () => {
  const [rows] = await pool.query(`
    SELECT DISTINCT d.*, r.topic, r.data
FROM tb_devices d
LEFT JOIN tb_device_realtime_data r ON d.mac_address = r.mac_address
LEFT JOIN tb_user_devices ud ON d.mac_address = ud.mac_address

  `);
  return rows;
};

const getDevicesPublic = async () => {
  const [rows] = await pool.query(`
    SELECT DISTINCT d.*, r.topic, r.data
FROM tb_devices d
LEFT JOIN tb_device_realtime_data r ON d.mac_address = r.mac_address
LEFT JOIN tb_user_devices ud ON d.mac_address = ud.mac_address

  `);
  return rows;
};



const getDevicesWithRealtimemac = async (mac_address) => {
  console.log("Parameter mac_address di model:", mac_address);
  const [rows] = await pool.query(`
    SELECT d.*, r.topic, r.data
    FROM tb_devices d
    LEFT JOIN tb_device_realtime_data r ON d.mac_address = r.mac_address
    WHERE d.mac_address = ?
  `, [mac_address]);
  console.log("Hasil query dari database:", rows);
  return rows;
};





module.exports = {
  createDevice,
  getDevices,
  getDeviceByMac,
  updateDevice,
  deleteDevice,
  countDevicesOnline,
  getDeviceByUserId,
  getDevicesWithRealtime,
  getDevicesWithRealtimemac,
  getDevicesWithAllRealtimecuy,
  getDevicesPublic
};
