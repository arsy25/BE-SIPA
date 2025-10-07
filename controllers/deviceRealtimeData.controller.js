const deviceRealtimeDataModel = require('../models/deviceRealtimeData.model');

const createDeviceRealtimeData = async (req, res) => {
  try {
    const { mac_address, topic } = req.body;

    // Validasi input minimal
    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address is required' });
    }
    if (!topic) {
      return res.status(400).json({ message: 'topic is required' });
    }
    

    const id = await deviceRealtimeDataModel.createDeviceRealtimeData({ mac_address, topic });

    res.status(201).json({
      message: 'Realtime data created successfully',
      data: { id, mac_address, topic },
    });
  } catch (err) {
    console.error('Error creating device realtime data:', err);
    res.status(500).json({ message: 'Failed to create realtime data', error: err.message });
  }
};


const getDeviceRealtimeData = async (req, res) => {
  try {
    const data = await deviceRealtimeDataModel.getDeviceRealtimeData();
    res.status(200).json({
      message: 'List of all realtime device data',
      count: data.length,
      data,
    });
  } catch (err) {
    console.error('Error fetching realtime device data:', err);
    res.status(500).json({ message: 'Failed to fetch realtime data', error: err.message });
  }
};

const updateDeviceRealtimeData = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'ID parameter is required' });

    const { topic, data } = req.body;

    // Validasi minimal salah satu field harus ada untuk update
    if (topic === undefined && data === undefined) {
      return res.status(400).json({ message: 'At least one of topic or data is required to update' });
    }

    const affected = await deviceRealtimeDataModel.updateDeviceRealtimeData(id, { topic, data });

    if (affected === 0) {
      return res.status(404).json({ message: `Realtime data with ID ${id} not found or no changes detected` });
    }

    res.status(200).json({ message: 'Realtime data updated successfully' });
  } catch (err) {
    console.error('Error updating realtime data:', err);
    res.status(500).json({ message: 'Failed to update realtime data', error: err.message });
  }
};

const deleteDeviceRealtimeData = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'ID parameter is required' });

    const affected = await deviceRealtimeDataModel.deleteDeviceRealtimeData(id);

    if (affected === 0) {
      return res.status(404).json({ message: `Realtime data with ID ${id} not found` });
    }

    res.status(200).json({ message: 'Realtime data deleted successfully' });
  } catch (err) {
    console.error('Error deleting realtime data:', err);
    res.status(500).json({ message: 'Failed to delete realtime data', error: err.message });
  }
};

const countDataByUserId = async (req, res) => {
  try {
    const user_id = req.params.user_id;
    if (!user_id) return res.status(400).json({ message: 'user_id parameter is required' });

    const count = await deviceRealtimeDataModel.countDataByUserId(user_id);

    res.status(200).json({
      message: `Count of realtime data submitted by user ${user_id}`,
      count,
    });
  } catch (err) {
    console.error('Error counting realtime data by user_id:', err);
    res.status(500).json({ message: 'Failed to count realtime data by user_id', error: err.message });
  }
};

const countDataByDeviceTypeId = async (req, res) => {
  try {
    const device_types_id = req.params.device_types_id;
    if (!device_types_id) return res.status(400).json({ message: 'device_types_id parameter is required' });

    const count = await deviceRealtimeDataModel.countDataByDeviceTypeId(device_types_id);

    res.status(200).json({
      message: `Count of realtime data for device type ${device_types_id}`,
      count,
    });
  } catch (err) {
    console.error('Error counting realtime data by device_types_id:', err);
    res.status(500).json({ message: 'Failed to count realtime data by device_types_id', error: err.message });
  }
};

const countAllDevices = async (req, res) => {
  try {
    const count = await deviceRealtimeDataModel.countAllDevices();

    res.status(200).json({
      message: 'Count of all devices with realtime data',
      count,
    });
  } catch (err) {
    console.error('Error counting all devices:', err);
    res.status(500).json({ message: 'Failed to count all devices', error: err.message });
  }
};

const getTopics = async (req, res) => {
  try {
    const topics = await deviceRealtimeDataModel.getAllTopics();

    res.status(200).json({
      message: 'List of unique topic routing keys',
      topics,
    });
  } catch (err) {
    console.error('Error fetching topics:', err);
    res.status(500).json({ message: 'Failed to fetch topics', error: err.message });
  }
};

const getDeviceRealtimeDataByMacAddress = async (req, res) => {
  try {
    const mac_address = req.params.mac_address;
    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address parameter is required' });
    }

    const realtimeData = await deviceRealtimeDataModel.getDeviceRealtimeDataByMacAddress(mac_address);

    if (!realtimeData) {
      return res.status(404).json({ message: `Realtime data for device with mac_address ${mac_address} not found` });
    }

    res.status(200).json({
      message: 'Realtime device data found',
      data: realtimeData,
    });
  } catch (err) {
    console.error('Error fetching realtime data by mac_address:', err);
    res.status(500).json({ message: 'Failed to fetch realtime device data', error: err.message });
  }
};

const upsertRealtimeData = async (req, res) => {
  try {
    const { mac_address, topic, data } = req.body;

    if (!mac_address || !topic || data === undefined) {
      return res.status(400).json({ message: "mac_address, topic, and data are required" });
    }

    const result = await deviceRealtimeDataModel.upsertDeviceRealtimeData({ mac_address, topic, data });

    res.status(200).json({ message: "Realtime data upserted successfully", result });
  } catch (error) {
    console.error("Error upserting realtime data:", error);
    res.status(500).json({ message: "Failed to upsert realtime data", error: error.message });
  }
};


module.exports = {
  createDeviceRealtimeData,
  getDeviceRealtimeData,
  updateDeviceRealtimeData,
  deleteDeviceRealtimeData,
  countDataByUserId,
  countDataByDeviceTypeId,
  countAllDevices,
  getTopics,
  upsertRealtimeData,
  getDeviceRealtimeDataByMacAddress
};
