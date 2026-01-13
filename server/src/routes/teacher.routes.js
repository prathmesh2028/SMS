const express = require('express');
const { getProfile, getClassStudents, submitAttendance, submitMarks, uploadStudyMaterial, addStudent, removeStudent } = require('../controllers/teacher.controller');
const { verifyToken, checkRole } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['teacher', 'admin'])); // Admin can also act as teacher mostly

router.get('/profile', getProfile);
router.get('/students/:className', getClassStudents);
router.post('/attendance', submitAttendance);
router.post('/marks', submitMarks);
router.post('/material', upload.single('file'), uploadStudyMaterial);
router.post('/students', addStudent);
router.delete('/students/:id', removeStudent);

module.exports = router;
