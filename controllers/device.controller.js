const deviceModel = require('../models/device.model');

const createDevice = async (req, res) => {
  try {
    const { mac_address, user_id, device_name, device_types_id, latitude, longitude, status } = req.body;

    // Validasi sederhana input minimal
    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address is required' });
    }

    // Bisa tambah validasi lain sesuai kebutuhan (misal device_types_id valid, status valid dst)

    await deviceModel.createDevice({ mac_address, user_id, device_name, device_types_id, latitude, longitude, status });
    res.status(201).json({
      message: 'Device created successfully',
      device: { mac_address, user_id, device_name, device_types_id, latitude, longitude, status },
    });
  } catch (err) {
    console.error('Error creating device:', err);
    res.status(500).json({ message: 'Failed to create device', error: err.message });
  }
};

const getDevicesByUserId = async (req, res) => {
  try {
    const user_id = req.params.user_id;  // ambil user_id dari parameter route
    if (!user_id) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const devices = await deviceModel.getDeviceByUserId(user_id);

    res.status(200).json({
      message: 'Devices fetched successfully',
      data: devices,
    });
  } catch (error) {
    console.error('Error fetching devices by user ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getDevicesWithRealtime = async (req, res) => {
  try {
    const user_id = req.params.user_id;
    if (!user_id) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const devices = await deviceModel.getDevicesWithRealtime(user_id);

    res.status(200).json({
      message: 'Devices with realtime data fetched successfully',
      data: devices,
    });
  } catch (error) {
    console.error('Error fetching devices with realtime data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getDevicesWithRealtimemac = async (req, res) => {
  try {
    let mac_address = req.params.mac_address;
    mac_address = mac_address.trim(); // menghilangkan spasi di awal/akhir

    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address parameter is required' });
    }

    const devices = await deviceModel.getDevicesWithRealtimemac(mac_address);

    res.status(200).json({
      message: 'Devices with realtime data fetched successfully',
      data: devices,
    });
  } catch (error) {
    console.error('Error fetching devices with realtime data by mac_address:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
const getDevicesWithAllRealtime = async (req, res) => {
  try {
    const devices = await deviceModel.getDevicesWithAllRealtimecuy();
    res.status(200).json({
      message: 'All devices with realtime data fetched successfully',
      data: devices,
    });
  } catch (error) {
    console.error('Error fetching all devices with realtime:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
const getDevicesPublics = async (req, res) => {
  try {
    const devices = await deviceModel.getDevicesPublic();
    res.status(200).json({
      message: 'All devices with realtime data fetched successfully',
      data: devices,
    });
  } catch (error) {
    console.error('Error fetching all devices with realtime:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getDevices = async (req, res) => {
  try {
    const devices = await deviceModel.getDevices();
    res.status(200).json({
      message: 'List of all devices',
      count: devices.length,
      devices,
    });
  } catch (err) {
    console.error('Error fetching devices:', err);
    res.status(500).json({ message: 'Failed to fetch devices', error: err.message });
  }
};

const getDeviceByMac = async (req, res) => {
  try {
    const mac_address = req.params.mac_address;
    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address parameter is required' });
    }

    const device = await deviceModel.getDeviceByMac(mac_address);
    if (!device) {
      return res.status(404).json({ message: `Device with mac_address ${mac_address} not found` });
    }

    res.status(200).json({
      message: 'Device found',
      device,
    });
  } catch (err) {
    console.error('Error fetching device by mac_address:', err);
    res.status(500).json({ message: 'Failed to fetch device', error: err.message });
  }
};


const updateDevice = async (req, res) => {
  try {
    const mac_address = req.params.mac_address;
    if (!mac_address) return res.status(400).json({ message: 'mac_address parameter is required' });

    const { user_id, device_name, device_types_id, latitude, longitude, status } = req.body;

    const affectedRows = await deviceModel.updateDevice(mac_address, { user_id, device_name, device_types_id, latitude, longitude, status });

    if (affectedRows === 0) {
      return res.status(404).json({ message: `Device with mac_address ${mac_address} not found or no changes detected` });
    }

    res.status(200).json({ message: 'Device updated successfully' });
  } catch (err) {
    console.error('Error updating device:', err);
    res.status(500).json({ message: 'Failed to update device', error: err.message });
  }
};

const deleteDevice = async (req, res) => {
  try {
    const mac_address = req.params.mac_address;
    if (!mac_address) return res.status(400).json({ message: 'mac_address parameter is required' });

    const affectedRows = await deviceModel.deleteDevice(mac_address);

    if (affectedRows === 0) {
      return res.status(404).json({ message: `Device with mac_address ${mac_address} not found` });
    }

    res.status(200).json({ message: 'Device deleted successfully' });
  } catch (err) {
    console.error('Error deleting device:', err);
    res.status(500).json({ message: 'Failed to delete device', error: err.message });
  }
};

const countOnlineDevices = async (req, res) => {
  try {
    const count = await deviceModel.countDevicesOnline();
    res.status(200).json({
      message: 'Count of online devices',
      count,
    });
  } catch (err) {
    console.error('Error counting online devices:', err);
    res.status(500).json({ message: 'Failed to count online devices', error: err.message });
  }
};

module.exports = {
  createDevice,
  getDevices,
  getDeviceByMac,
  updateDevice,
  deleteDevice,
  countOnlineDevices,
  getDevicesByUserId,
  getDevicesWithRealtime,
  getDevicesWithRealtimemac,
  getDevicesWithAllRealtime,
  getDevicesPublics
};
