const express = require('express');
const router = express.Router();
const deviceTypeController = require('../controllers/deviceType.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.post('/', authenticate, deviceTypeController.createDeviceType);
router.get('/', authenticate, deviceTypeController.getDeviceTypes);
router.get('/:id', authenticate, deviceTypeController.getDeviceTypeById);
router.put('/:id', authenticate, deviceTypeController.updateDeviceType);
router.delete('/:id', authenticate, deviceTypeController.deleteDeviceType);

module.exports = router;
