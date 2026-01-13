const { db } = require('../config/db');
const bcrypt = require('bcryptjs');

const seedData = () => {
    console.log('Seeding database with EXTENDED rich dummy data...');

    const passwordHash = bcrypt.hashSync('123456', 8);

    // 1. Ensure Teachers & Base Users Exist
    const baseUsers = [
        { name: 'Admin User', email: 'admin@test.com', password: passwordHash, role: 'admin' },
        { name: 'John Teacher', email: 'teacher@test.com', password: passwordHash, role: 'teacher' },
    ];

    let teacherId;

    baseUsers.forEach(user => {
        let existing = db.prepare('SELECT id FROM users WHERE email = ?').get(user.email);
        let userId = existing ? existing.id : db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run(user.name, user.email, user.password, user.role).lastInsertRowid;

        if (user.role === 'teacher') {
            let teacher = db.prepare('SELECT id FROM teachers WHERE user_id = ?').get(userId);
            teacherId = teacher ? teacher.id : db.prepare('INSERT INTO teachers (user_id, subject) VALUES (?, ?)').run(userId, 'Mathematics').lastInsertRowid;
        }
    });

    console.log('Base users checked/created.');

    // 2. Generate 20 Dummy Students
    console.log('Generating 20 students...');
    const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Myra', 'Ira', 'Riya', 'Kiara', 'Ana'];
    const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Patel', 'Reddy', 'Nair', 'Singh', 'Kapoor'];

    // Clear existing dummy students to avoid duplicates if re-running (optional, but cleaner for demo)
    // For now we just append if email doesn't exist
    for (let i = 1; i <= 20; i++) {
        const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${fName} ${lName}`;
        const email = `student${i}@test.com`;
        const rollNo = `STD${100 + i}`;

        let existingSt = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (!existingSt) {
            const userId = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run(name, email, passwordHash, 'student').lastInsertRowid;
            const studentId = db.prepare('INSERT INTO students (user_id, roll_no, class) VALUES (?, ?, ?)').run(userId, rollNo, '10A').lastInsertRowid;

            // Seed Attendance for this student (Past 7 days)
            const attendanceStatuses = ['Present', 'Present', 'Present', 'Absent', 'Present', 'Late', 'Present'];
            attendanceStatuses.forEach((status, dayIdx) => {
                const date = new Date();
                date.setDate(date.getDate() - (7 - dayIdx));
                const dateStr = date.toISOString().split('T')[0];
                try {
                    db.prepare('INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)').run(studentId, dateStr, (Math.random() > 0.8 ? 'Absent' : Math.random() > 0.9 ? 'Late' : 'Present'));
                } catch (e) { }
            });

            // Seed Marks for this student
            const subjects = ['Math', 'Science', 'English', 'History', 'Art'];
            subjects.forEach(sub => {
                const marks = Math.floor(Math.random() * (99 - 60 + 1) + 60); // Random marks 60-99
                db.prepare('INSERT INTO marks (student_id, subject, exam_type, marks_obtained, total_marks) VALUES (?, ?, ?, ?, ?)').run(studentId, sub, 'Midterm', marks, 100);
            });
            console.log(`Generated ${name} (${rollNo})`);
        }
    }

    // 3. Ensure Materials
    if (teacherId) {
        const matCheck = db.prepare('SELECT count(*) as count FROM materials').get();
        if (matCheck.count === 0) {
            db.prepare('INSERT INTO materials (title, description, file_path, uploaded_by, class) VALUES (?, ?, ?, ?, ?)').run('Algebra Basics', 'Intro to Algebra', 'uploads/algebra.pdf', teacherId, '10A');
            db.prepare('INSERT INTO materials (title, description, file_path, uploaded_by, class) VALUES (?, ?, ?, ?, ?)').run('Shakespeare Notes', 'Hamlet Summary', 'uploads/notes.pdf', teacherId, '10A');
        }
    }

    console.log('Database seeding complete: 20 Students added with data.');
};

seedData();
