const { getTeacherProfile, markAttendance, updateMarks, addMaterial, getStudentsByClass, createStudent, deleteStudent } = require('../models/teacher.model');

const getProfile = (req, res) => {
    const userId = req.user.id;
    const teacher = getTeacherProfile(userId);
    if (!teacher) return res.status(404).json({ message: 'Teacher profile not found' });
    res.json(teacher);
};

const getClassStudents = (req, res) => {
    const { className } = req.params;
    const students = getStudentsByClass(className);
    res.json(students);
};

const submitAttendance = (req, res) => {
    const attendanceData = req.body; // Array of { student_id, date, status }
    try {
        markAttendance(attendanceData);
        res.status(200).json({ message: 'Attendance marked successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error marking attendance', error: error.message });
    }
};

const submitMarks = (req, res) => {
    const marksData = req.body; // Array
    try {
        updateMarks(marksData);
        res.status(200).json({ message: 'Marks updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating marks', error: error.message });
    }
};

const uploadStudyMaterial = (req, res) => {
    // req.file contains file info
    // req.body contains other fields
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    const { title, description, className } = req.body;
    const userId = req.user.id; // User ID from token
    // We need teacher ID. 
    const teacher = getTeacherProfile(userId);
    if (!teacher) return res.status(403).json({ message: 'Not authorized as teacher' });

    try {
        const materialId = addMaterial({
            title,
            description,
            file_path: req.file.path,
            uploaded_by: teacher.id,
            className
        });
        res.status(201).json({ message: 'Material uploaded successfully', id: materialId });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading material', error: error.message });
    }
};

const addStudent = (req, res) => {
    const { name, email, roll_no, className } = req.body;
    try {
        createStudent({ name, email, roll_no, className });
        res.status(201).json({ message: 'Student created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error creating student', error: error.message });
    }
};

const removeStudent = (req, res) => {
    const { id } = req.params;
    try {
        deleteStudent(id);
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student', error: error.message });
    }
};

module.exports = {
    getProfile,
    getClassStudents,
    submitAttendance,
    submitMarks,
    uploadStudyMaterial,
    addStudent,
    removeStudent
};
