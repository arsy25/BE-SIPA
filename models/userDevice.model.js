const { pool } = require('../config');

// Cek device sudah ada di tb_devices
const findDeviceByMac = async (mac_address) => {
  const [rows] = await pool.query(
    'SELECT * FROM tb_devices WHERE mac_address = ?',
    [mac_address]
  );
  return rows[0];
};

const findDevicesByUserId = async (user_id) => {
  const [rows] = await pool.query(
    `SELECT d.mac_address, ud.user_id, d.device_name, d.device_types_id, d.latitude, d.longitude, d.status, d.created_at
     FROM tb_devices d
     INNER JOIN tb_user_devices ud ON d.mac_address = ud.mac_address
     WHERE ud.user_id = ?`,
    [user_id]
  );
  return rows; // hanya device milik user yang diberikan
};


// Insert device baru ke tb_devices dengan registered_by
const createDevice = async ({
  mac_address,
  device_name,
  device_types_id,
  latitude,
  longitude,
  status,
  user_id = null,  // tambahkan parameter user_id
}) => {
  const [result] = await pool.query(
    `INSERT INTO tb_devices 
     (mac_address, device_name, device_types_id, latitude, longitude, status, user_id) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [mac_address, device_name, device_types_id, latitude, longitude, status, user_id]
  );
  return result.insertId;
};

const updateDevice = async (mac_address, updateData) => {
  // Buat query dinamis dari updateData object
  const fields = Object.keys(updateData);
  const values = Object.values(updateData);

  if (fields.length === 0) {
    throw new Error('No data to update');
  }

  // Membuat bagian SET col1 = ?, col2 = ?, ...
  const setString = fields.map(field => `${field} = ?`).join(', ');

  const [result] = await pool.query(
    `UPDATE tb_devices SET ${setString} WHERE mac_address = ?`,
    [...values, mac_address]
  );

  // Cek apakah ada baris yang terupdate
  if (result.affectedRows === 0) return null;

  // Ambil data device terbaru setelah update
  const updatedDevice = await findDeviceByMac(mac_address);
  return updatedDevice;
};

// Cek apakah relasi user-device sudah ada
const findUserDevice = async (user_id, mac_address) => {
  const [rows] = await pool.query(
    `SELECT * FROM tb_user_devices WHERE user_id = ? AND mac_address = ?`,
    [user_id, mac_address]
  );
  return rows[0];
};

// Insert relasi user-device
const createUserDeviceRelation = async (user_id, mac_address) => {
  const [result] = await pool.query(
    `INSERT INTO tb_user_devices (user_id, mac_address) VALUES (?, ?)`,
    [user_id, mac_address]
  );
  return result.insertId;
};

module.exports = {
  findDeviceByMac,
  createDevice,
  findUserDevice,
  createUserDeviceRelation,
  findDevicesByUserId,
  updateDevice
};
