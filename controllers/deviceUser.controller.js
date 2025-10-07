const userDeviceModel = require('../models/userDevice.model');

const registerOrGetDeviceForUser = async (req, res) => {
  const user_id = req.user?.id_user;
  const { mac_address, device_name, device_types_id, latitude, longitude, status } = req.body;

  console.log('DEBUG: user_id =', user_id);

  if (!user_id) {
    return res.status(401).json({ message: 'Unauthorized: user_id missing' });
  }

  if (!mac_address) {
    return res.status(400).json({ message: 'mac_address is required' });
  }

  try {
    // Cek device sudah ada atau belum
    let device = await userDeviceModel.findDeviceByMac(mac_address);

    if (!device) {
      // Insert device baru, sertakan user_id sebagai pemilik device
      await userDeviceModel.createDevice({
        mac_address,
        device_name: device_name || null,
        device_types_id: device_types_id || null,
        latitude: latitude || null,
        longitude: longitude || null,
        status: status || 'offline',
        user_id: user_id,
      });

      device = await userDeviceModel.findDeviceByMac(mac_address);
    }

    // Cek relasi user-device
    const userDevice = await userDeviceModel.findUserDevice(user_id, mac_address);

    if (userDevice) {
      return res.status(409).json({
        message: 'You already have this device registered',
        device,            // kirim juga device supaya client punya data terbaru
      });
    }

    // Buat relasi user-device
    await userDeviceModel.createUserDeviceRelation(user_id, mac_address);

    res.status(201).json({
      message: 'Device has been registered to your account',
      device,
    });
  } catch (error) {
    console.error('Error register device:', error);
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

const getDevicesByUser = async (req, res) => {
  const user_id = req.user?.id_user;

  if (!user_id) {
    return res.status(401).json({ message: 'Unauthorized: user_id missing' });
  }

  try {
    const devices = await userDeviceModel.findDevicesByUserId(user_id);

    res.status(200).json({
      message: 'List of devices for the user',
      devices,
    });
  } catch (error) {
    console.error('Error fetching user devices:', error);
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

const updateDeviceForUser = async (req, res) => {
  const user_id = req.user?.id_user;
  const mac_address = req.params.mac_address;
  const updateData = req.body;

  if (!user_id) {
    return res.status(401).json({ message: 'Unauthorized: user_id missing' });
  }

  if (!mac_address) {
    return res.status(400).json({ message: 'mac_address is required in params' });
  }

  try {
    // Pastikan device ini milik user yang sedang request
    const userDeviceRel = await userDeviceModel.findUserDevice(user_id, mac_address);
    if (!userDeviceRel) {
      return res.status(403).json({ message: 'Forbidden: You do not own this device' });
    }

    const updatedDevice = await userDeviceModel.updateDevice(mac_address, updateData);
    if (!updatedDevice) {
      return res.status(404).json({ message: 'Device not found' });
    }

    res.status(200).json({
      message: 'Device updated successfully',
      device: updatedDevice,
    });
  } catch (error) {
    console.error('Error updating device:', error);
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

module.exports = { registerOrGetDeviceForUser, getDevicesByUser, updateDeviceForUser };
