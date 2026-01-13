const { getStudentProfile, getStudentAttendance, getStudentMarks, getMaterialsForClass } = require('../models/student.model');

const getProfile = (req, res) => {
    const userId = req.user.id;
    const student = getStudentProfile(userId);

    if (!student) {
        return res.status(404).json({ message: 'Student profile not found' });
    }
    res.json(student);
};

const getAttendance = (req, res) => {
    // We need student_id, first get profile
    const userId = req.user.id;
    const student = getStudentProfile(userId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const attendance = getStudentAttendance(student.id);
    res.json(attendance);
};

const getMarks = (req, res) => {
    const userId = req.user.id;
    const student = getStudentProfile(userId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const marks = getStudentMarks(student.id);
    res.json(marks);
};

const getMaterials = (req, res) => {
    const userId = req.user.id;
    const student = getStudentProfile(userId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const materials = getMaterialsForClass(student.class);
    res.json(materials);
};

module.exports = {
    getProfile,
    getAttendance,
    getMarks,
    getMaterials
};
