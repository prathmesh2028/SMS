const { db } = require('../config/db');

const findUserByEmail = (email) => {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
};

const createUser = (user) => {
    const { name, email, password, role } = user;
    const info = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run(name, email, password, role);
    return { id: info.lastInsertRowid, ...user };
};

const findUserById = (id) => {
    return db.prepare('SELECT id, name, email, role, password FROM users WHERE id = ?').get(id);
};

const updateUser = (id, data) => {
    const { name, email, role } = data;
    // Build query dynamically or just update all allowed fields
    db.prepare('UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?').run(name, email, role, id);
    return findUserById(id);
};

const updatePassword = (id, hashedPassword) => {
    db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashedPassword, id);
};

module.exports = {
    findUserByEmail,
    createUser,
    findUserById,
    updateUser,
    updatePassword
};
