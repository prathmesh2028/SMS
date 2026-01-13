const { db } = require('../config/db');

const getTeacherProfile = (userId) => {
    return db.prepare(`
        SELECT t.*, u.name, u.email 
        FROM teachers t 
        JOIN users u ON t.user_id = u.id 
        WHERE u.id = ?
    `).get(userId);
};

const markAttendance = (attendanceData) => {
    // attendanceData: [{ student_id, date, status }]
    // Using transaction for bulk insert/update
    const insert = db.prepare('INSERT OR REPLACE INTO attendance (student_id, date, status) VALUES (@student_id, @date, @status)');
    const insertMany = db.transaction((attendance) => {
        for (const record of attendance) {
            insert.run(record);
        }
    });
    insertMany(attendanceData);
};

const updateMarks = (marksData) => {
    // marksData: { student_id, subject, exam_type, marks_obtained, total_marks }
    // Check if exists first to update or insert? Or just insert new record? 
    // Usually marks are for a specific exam. Let's assume Insert/Update logic.
    // For simplicity, we just insert a new record or update if logic requires unique constraint (we didn't add unique on marks table yet except ID).
    // Let's just Insert for now.
    const stmt = db.prepare(`
        INSERT INTO marks (student_id, subject, exam_type, marks_obtained, total_marks) 
        VALUES (@student_id, @subject, @exam_type, @marks_obtained, @total_marks)
    `);
    const insertMany = db.transaction((marks) => {
        for (const record of marks) {
            stmt.run(record);
        }
    });
    insertMany(marksData);
};

const addMaterial = (material) => {
    const { title, description, file_path, uploaded_by, className } = material;
    const info = db.prepare(`
        INSERT INTO materials (title, description, file_path, uploaded_by, class) 
        VALUES (?, ?, ?, ?, ?)
    `).run(title, description, file_path, uploaded_by, className);
    return info.lastInsertRowid;
};

const getStudentsByClass = (className) => {
    return db.prepare(`
        SELECT s.id, s.roll_no, u.name 
        FROM students s 
        JOIN users u ON s.user_id = u.id 
        WHERE s.class = ?
    `).all(className);
};

const createStudent = (studentData) => {
    const { name, email, roll_no, className } = studentData;
    const defaultPassword = require('bcryptjs').hashSync('123456', 8);

    // Transaction to create user and student record
    const transaction = db.transaction(() => {
        const userStmt = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
        const info = userStmt.run(name, email, defaultPassword, 'student');
        const userId = info.lastInsertRowid;

        const studentStmt = db.prepare('INSERT INTO students (user_id, roll_no, class) VALUES (?, ?, ?)');
        studentStmt.run(userId, roll_no, className);
        return userId;
    });

    return transaction();
};

const deleteStudent = (studentId) => {
    // Determine user_id from student_id first to delete from users table too (cascade should handle it if set up, but let's be safe)
    // Actually, our schema has ON DELETE CASCADE on students.user_id -> users.id is usually parental. 
    // Wait, students table has FK to users. If we delete user, student is deleted. 
    // But we have student_id. Let's get user_id first.
    const student = db.prepare('SELECT user_id FROM students WHERE id = ?').get(studentId);
    if (student) {
        db.prepare('DELETE FROM users WHERE id = ?').run(student.user_id);
    }
};

module.exports = {
    getTeacherProfile,
    markAttendance,
    updateMarks,
    addMaterial,
    getStudentsByClass,
    createStudent,
    deleteStudent
};
