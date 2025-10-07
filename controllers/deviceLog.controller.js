const deviceLogModel = require('../models/deviceLog.model');
const { pool } = require('../config');
const ExcelJS = require('exceljs');

const exportDeviceLogsToExcel = async (req, res) => {
  try {
const [rows] = await pool.query(`SELECT id_device_logs, mac_address, log_type, log_value, created_at FROM tb_device_logs ORDER BY created_at DESC`);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Device Logs');

    // Definisikan kolom dengan kolom baru berdasar data di log_value
    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'MAC Address', key: 'mac_address', width: 20 },
      { header: 'Log Type', key: 'log_type', width: 20 },
      { header: 'Temperature', key: 'temperature', width: 15 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'API', key: 'api', width: 30 },
      { header: 'Relay', key: 'relay', width: 15 },
      { header: 'Smoke', key: 'smoke', width: 20 },
      { header: 'Created At', key: 'created_at', width: 25 },
    ];
    worksheet.columns.forEach(column => {
  column.alignment = { vertical: 'middle', horizontal: 'center' };
});

// Ganti background header jadi merah
worksheet.getRow(1).eachCell(cell => {
  cell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFFF0000' } // Merah terang RGB
  };
  cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }; // Font tebal warna putih agar kontras
  cell.alignment = { horizontal: 'center', vertical: 'middle' };
});

rows.forEach(row => {
  let logData = {};
  try {
    console.log('Raw log_value:', row.log_value);

    // Jika log_value sudah objek, langsung ambil data, jika string baru parse
    const logValueObj = typeof row.log_value === 'string' ? JSON.parse(row.log_value) : row.log_value;
    
    // Data masih string JSON, parse lagi
    if (typeof logValueObj.data === 'string') {
      logData = JSON.parse(logValueObj.data);
    } else {
      logData = logValueObj.data || {};
    }

    console.log('Parsed logData:', logData);
  } catch (error) {
    console.error('Parsing error:', error);
    logData = {};
  }

  worksheet.addRow({
    id: row.id_device_logs || row.id || '',
    mac_address: row.mac_address || '',
    log_type: row.log_type || '',
    temperature: logData.temperature || '',
    status: logData.status || '',
    api: logData.api || '',
    relay: logData.relay || '',
    smoke: logData.smoke || '',
    created_at: row.created_at || '',
  });

    console.log('Adding row to worksheet:', {
    id: row.id_device_logs,
    mac_address: row.mac_address,
    log_type: row.log_type,
    temperature: logData.temperature || '',
    status: logData.status || '',
    api: logData.api || '',
    relay: logData.relay || '',
    smoke: logData.smoke || '',
    created_at: row.created_at,
  });
});


    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader('Content-Disposition', 'attachment; filename=device_logs.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error('Failed to export device logs to Excel:', error);
    res.status(500).json({ message: 'Failed to export device logs.', error: error.message });
  }
};

const createDeviceLog = async (req, res) => {
  try {
    const { mac_address, log_type, log_value } = req.body;

    // Validasi input minimal
    if (!mac_address) {
      return res.status(400).json({ message: 'mac_address is required' });
    }
    if (!log_type) {
      return res.status(400).json({ message: 'log_type is required' });
    }
    if (log_value === undefined || log_value === null) {
      return res.status(400).json({ message: 'log_value is required' });
    }

    const id = await deviceLogModel.createDeviceLog({ mac_address, log_type, log_value });
    res.status(201).json({
      message: 'Device log created successfully',
      log: { id, mac_address, log_type, log_value },
    });
  } catch (err) {
    console.error('Error creating device log:', err);
    res.status(500).json({ message: 'Failed to create device log', error: err.message });
  }
};

const getDeviceLogs = async (req, res) => {
  try {
    const logs = await deviceLogModel.getDeviceLogs();
    res.status(200).json({
      message: 'List of all device logs',
      count: logs.length,
      logs,
    });
  } catch (err) {
    console.error('Error fetching device logs:', err);
    res.status(500).json({ message: 'Failed to fetch device logs', error: err.message });
  }
};

const getDeviceLogById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Log ID parameter is required' });

    const log = await deviceLogModel.getDeviceLogById(id);
    if (!log) return res.status(404).json({ message: `Log with ID ${id} not found` });

    res.status(200).json({
      message: 'Device log found',
      log,
    });
  } catch (err) {
    console.error('Error fetching device log by ID:', err);
    res.status(500).json({ message: 'Failed to fetch device log', error: err.message });
  }
};

const updateDeviceLog = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Log ID parameter is required' });

    const { log_type, log_value } = req.body;

    // Optional: wajibkan minimal salah satu field untuk update
    if (log_type === undefined && log_value === undefined) {
      return res.status(400).json({ message: 'At least one of log_type or log_value is required to update' });
    }

    const affected = await deviceLogModel.updateDeviceLog(id, { log_type, log_value });

    if (affected === 0) {
      return res.status(404).json({ message: `Log with ID ${id} not found or no changes detected` });
    }

    res.status(200).json({ message: 'Device log updated successfully' });
  } catch (err) {
    console.error('Error updating device log:', err);
    res.status(500).json({ message: 'Failed to update device log', error: err.message });
  }
};

const deleteDeviceLog = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Log ID parameter is required' });

    const affected = await deviceLogModel.deleteDeviceLog(id);

    if (affected === 0) {
      return res.status(404).json({ message: `Log with ID ${id} not found` });
    }

    res.status(200).json({ message: 'Device log deleted successfully' });
  } catch (err) {
    console.error('Error deleting device log:', err);
    res.status(500).json({ message: 'Failed to delete device log', error: err.message });
  }
};

const deleteLogsByMacAddress = async (req, res) => {
  try {
    const { mac_address } = req.params;

    if (!mac_address) {
      return res.status(400).json({ message: 'Parameter mac_address wajib diisi' });
    }

    const affected = await deviceLogModel.deleteLogsByMacAddress(mac_address);

    if (affected === 0) {
      return res.status(404).json({ message: `Tidak ditemukan logs untuk mac_address ${mac_address}` });
    }

    res.status(200).json({
      message: `Berhasil menghapus ${affected} logs untuk perangkat dengan mac_address ${mac_address}`
    });
  } catch (err) {
    console.error('Error deleting device logs by mac_address:', err);
    res.status(500).json({ message: 'Gagal menghapus device logs', error: err.message });
  }
};

const countLogsByMacAddress = async (req, res) => {
  try {
    const mac_address = req.params.mac_address;
    if (!mac_address) return res.status(400).json({ message: 'mac_address parameter is required' });

    const count = await deviceLogModel.countLogsByMacAddress(mac_address);

    res.status(200).json({
      message: `Count of logs for device ${mac_address}`,
      count,
    });
  } catch (err) {
    console.error('Error counting logs by mac_address:', err);
    res.status(500).json({ message: 'Failed to count device logs', error: err.message });
  }
};

async function getLogsByMacAddress(req, res) {
  try {
    const mac_address = req.params.mac_address;

if (!mac_address) {
  return res.status(400).json({ message: 'Parameter mac_address wajib diisi' });
}


    // Optional query param untuk pagination
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const logs = await deviceLogModel.getDeviceLogsByMacAddress(mac_address, limit, offset);

    res.json({
      mac_address,
      limit,
      offset,
      logs,
    });
  } catch (err) {
    console.error('Error fetching device logs:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}


module.exports = {
  createDeviceLog,
  getDeviceLogs,
  getDeviceLogById,
  updateDeviceLog,
  deleteDeviceLog,
  countLogsByMacAddress,
  getLogsByMacAddress,
  deleteLogsByMacAddress,
  exportDeviceLogsToExcel
};
