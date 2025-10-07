const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/device.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/public', deviceController.getDevicesPublics);
router.post('/', authenticate, deviceController.createDevice);
router.get('/', authenticate, deviceController.getDevices);
router.get('/:mac_address', authenticate, deviceController.getDeviceByMac);
router.put('/:mac_address', authenticate, deviceController.updateDevice);
router.delete('/:mac_address', authenticate, deviceController.deleteDevice);
router.get('/count/status/online', authenticate, deviceController.countOnlineDevices);
router.get('/user/:user_id', authenticate, deviceController.getDevicesByUserId);
router.get('/realtime/:user_id',authenticate, deviceController.getDevicesWithRealtime);
router.get('/realtimes/:mac_address',authenticate, deviceController.getDevicesWithRealtimemac);
router.get('/realtime/all/devices',authenticate, deviceController.getDevicesWithAllRealtime);

module.exports = router;
