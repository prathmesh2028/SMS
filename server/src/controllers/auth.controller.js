const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { findUserByEmail, createUser, findUserById } = require('../models/user.model');

const register = (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = findUserByEmail(email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = bcrypt.hashSync(password, 8);

    try {
        const newUser = createUser({ name, email, password: hashedPassword, role });
        res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
};

const login = (req, res) => {
    const { email, password } = req.body;

    const user = findUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
        return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: 86400 // 24 hours
    });

    res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        accessToken: token
    });
};

const getMe = (req, res) => {
    const user = findUserById(req.user.id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    const { password, ...userWithoutPassword } = user;
    res.status(200).json(userWithoutPassword);
};

const updateProfile = (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    try {
        const updatedUser = updateUser(req.user.id, { name });
        const { password, ...userWithoutPassword } = updatedUser;
        res.status(200).json(userWithoutPassword);
    } catch (error) {
        res.status(500).json({ message: 'Error updating profile' });
    }
};

const changePassword = (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const user = findUserById(req.user.id);
    const passwordIsValid = bcrypt.compareSync(currentPassword, user.password);

    if (!passwordIsValid) {
        return res.status(401).json({ message: 'Invalid current password' });
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 8);
    updatePassword(req.user.id, hashedPassword);

    res.status(200).json({ message: 'Password updated successfully' });
};

module.exports = {
    register,
    login,
    getMe,
    updateProfile,
    changePassword
};
