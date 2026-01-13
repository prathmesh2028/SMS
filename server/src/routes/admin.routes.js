const express = require('express');
const { getAllUsers, deleteUser, addUser, editUser } = require('../controllers/admin.controller');
const { verifyToken, checkRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['admin']));

router.get('/users', getAllUsers);
router.post('/users', addUser);
router.put('/users/:id', editUser);
router.delete('/users/:id', deleteUser);

module.exports = router;
