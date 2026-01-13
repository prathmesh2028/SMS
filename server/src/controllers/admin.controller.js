const { db } = require('../config/db');

const getAllUsers = (req, res) => {
    const users = db.prepare('SELECT id, name, email, role, created_at FROM users').all();
    res.json(users);
};

const deleteUser = (req, res) => {
    const { id } = req.params;
    try {
        db.prepare('DELETE FROM users WHERE id = ?').run(id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
};

const addUser = (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const bcrypt = require('bcryptjs');
        const hashedPassword = bcrypt.hashSync(password, 8);
        const { createUser } = require('../models/user.model');
        // Note: admin.controller needs to require createUser if not already done, or we can use db directly but model is cleaner.
        // Let's import createUser at the top of the file in the next step or assume it is available if I change imports.
        // Actually, let's just use the model function. I need to check imports.
        // Wait, I can't easily change imports in this chunk without seeing top.
        // I will trust that I will update imports in next tool call.
        const newUser = require('../models/user.model').createUser({ name, email, password: hashedPassword, role });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
};

const editUser = (req, res) => {
    const { id } = req.params;
    const { name, email, role } = req.body;
    try {
        const { updateUser } = require('../models/user.model');
        const updatedUser = updateUser(id, { name, email, role });
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

module.exports = {
    getAllUsers,
    deleteUser,
    addUser,
    editUser
};
