const express = require('express');
const router = express.Router();
const deviceRealtimeDataController = require('../controllers/deviceRealtimeData.controller');
const { authenticate } = require('../middlewares/auth.middleware');
router.get('/topics', deviceRealtimeDataController.getTopics);
router.post('/device/realtime', deviceRealtimeDataController.upsertRealtimeData);
router.post('/', authenticate, deviceRealtimeDataController.createDeviceRealtimeData);
router.get('/', authenticate, deviceRealtimeDataController.getDeviceRealtimeData);
router.get('/:mac_address', authenticate, deviceRealtimeDataController.getDeviceRealtimeDataByMacAddress);
router.put('/:id', authenticate, deviceRealtimeDataController.updateDeviceRealtimeData);
router.delete('/:id', authenticate, deviceRealtimeDataController.deleteDeviceRealtimeData);


// Count endpoints
router.get('/count/user/:user_id', authenticate, deviceRealtimeDataController.countDataByUserId);
router.get('/count/device_type/:device_types_id', authenticate, deviceRealtimeDataController.countDataByDeviceTypeId);
router.get('/count/all_devices', authenticate, deviceRealtimeDataController.countAllDevices);

module.exports = router;
