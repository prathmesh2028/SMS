const express = require('express');
const { getMyNotifications, sendNotification } = require('../controllers/notification.controller');
const { verifyToken, checkRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verifyToken);

// All authenticated users can get notifications
router.get('/', getMyNotifications);

// Only Admin and Teacher can send notifications
router.post('/', checkRole(['admin', 'teacher']), sendNotification);

module.exports = router;
