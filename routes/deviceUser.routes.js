const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const { registerOrGetDeviceForUser, getDevicesByUser, updateDeviceForUser } = require('../controllers/deviceUser.controller');

router.post('/register', authenticate, registerOrGetDeviceForUser);
router.get('/my-devices', authenticate, getDevicesByUser);
router.put('/:mac_address', authenticate, updateDeviceForUser);

module.exports = router;
