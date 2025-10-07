const deviceTypeModel = require('../models/deviceType.model');

const createDeviceType = async (req, res) => {
  try {
    const { type_name, description } = req.body;

    // Validasi input minimal
    if (!type_name) {
      return res.status(400).json({ message: 'type_name is required' });
    }

    const id = await deviceTypeModel.createDeviceType({ type_name, description });

    res.status(201).json({
      message: 'Device type created successfully',
      deviceType: { id, type_name, description },
    });
  } catch (err) {
    console.error('Error creating device type:', err);
    res.status(500).json({ message: 'Failed to create device type', error: err.message });
  }
};

const getDeviceTypes = async (req, res) => {
  try {
    const deviceTypes = await deviceTypeModel.getDeviceTypes();

    res.status(200).json({
      message: 'List of device types',
      count: deviceTypes.length,
      deviceTypes,
    });
  } catch (err) {
    console.error('Error fetching device types:', err);
    res.status(500).json({ message: 'Failed to fetch device types', error: err.message });
  }
};

const getDeviceTypeById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'ID parameter is required' });

    const deviceType = await deviceTypeModel.getDeviceTypeById(id);
    if (!deviceType) return res.status(404).json({ message: `Device type with ID ${id} not found` });

    res.status(200).json({
      message: 'Device type found',
      deviceType,
    });
  } catch (err) {
    console.error('Error fetching device type by ID:', err);
    res.status(500).json({ message: 'Failed to fetch device type', error: err.message });
  }
};

const updateDeviceType = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'ID parameter is required' });

    const { type_name, description } = req.body;

    if (type_name === undefined && description === undefined) {
      return res.status(400).json({ message: 'At least one of type_name or description is required to update' });
    }

    const affectedRows = await deviceTypeModel.updateDeviceType(id, { type_name, description });

    if (affectedRows === 0) {
      return res.status(404).json({ message: `Device type with ID ${id} not found or no changes detected` });
    }

    res.status(200).json({ message: 'Device type updated successfully' });
  } catch (err) {
    console.error('Error updating device type:', err);
    res.status(500).json({ message: 'Failed to update device type', error: err.message });
  }
};

const deleteDeviceType = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'ID parameter is required' });

    const affectedRows = await deviceTypeModel.deleteDeviceType(id);

    if (affectedRows === 0) {
      return res.status(404).json({ message: `Device type with ID ${id} not found` });
    }

    res.status(200).json({ message: 'Device type deleted successfully' });
  } catch (err) {
    console.error('Error deleting device type:', err);
    res.status(500).json({ message: 'Failed to delete device type', error: err.message });
  }
};

module.exports = {
  createDeviceType,
  getDeviceTypes,
  getDeviceTypeById,
  updateDeviceType,
  deleteDeviceType,
};
