const { db } = require('../config/db');

const getStudentProfile = (userId) => {
    return db.prepare(`
        SELECT s.*, u.name, u.email 
        FROM students s 
        JOIN users u ON s.user_id = u.id 
        WHERE u.id = ?
    `).get(userId);
};

const getStudentAttendance = (studentId) => {
    return db.prepare('SELECT * FROM attendance WHERE student_id = ? ORDER BY date DESC').all(studentId);
};

const getStudentMarks = (studentId) => {
    return db.prepare('SELECT * FROM marks WHERE student_id = ?').all(studentId);
};

const getMaterialsForClass = (className) => {
    return db.prepare('SELECT * FROM materials WHERE class = ? ORDER BY created_at DESC').all(className);
};

module.exports = {
    getStudentProfile,
    getStudentAttendance,
    getStudentMarks,
    getMaterialsForClass
};
