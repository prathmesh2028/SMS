const { db } = require('../config/db');
const bcrypt = require('bcryptjs');

const reset = () => {
    console.log('Resetting teacher password...');
    const email = 'teacher@test.com';
    const password = '123456';
    const hashedPassword = bcrypt.hashSync(password, 8);

    // Check if user exists first
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) {
        console.log(`User ${email} not found! Creating it...`);
        db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run('John Teacher', email, hashedPassword, 'teacher');
        console.log(`Created user ${email}`);
        return;
    }

    const stmt = db.prepare('UPDATE users SET password = ? WHERE email = ?');
    const result = stmt.run(hashedPassword, email);

    if (result.changes > 0) {
        console.log(`Password for ${email} reset successfully to '123456'.`);
    } else {
        console.log(`Failed to update password for ${email}.`);
    }
};

reset();
