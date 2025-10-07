const express = require('express');
const router = express.Router();
const deviceLogController = require('../controllers/deviceLog.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.post('/', deviceLogController.createDeviceLog);
router.get('/export-excel',authenticate, deviceLogController.exportDeviceLogsToExcel);
router.get('/', authenticate, deviceLogController.getDeviceLogs);
router.get('/:id', authenticate, deviceLogController.getDeviceLogById);
router.get('/logs/:mac_address', deviceLogController.getLogsByMacAddress);
router.put('/:id', authenticate, deviceLogController.updateDeviceLog);
router.delete('/:id', authenticate, deviceLogController.deleteDeviceLog);
router.delete('/logs/:mac_address', deviceLogController.deleteLogsByMacAddress);

// Count logs by MAC address
router.get('/count/mac/:mac_address', authenticate, deviceLogController.countLogsByMacAddress);

module.exports = router;
