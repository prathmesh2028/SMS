const express = require('express');
const { getProfile, getAttendance, getMarks, getMaterials } = require('../controllers/student.controller');
const { verifyToken, checkRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['student']));

router.get('/profile', getProfile);
router.get('/attendance', getAttendance);
router.get('/marks', getMarks);
router.get('/materials', getMaterials);

module.exports = router;
