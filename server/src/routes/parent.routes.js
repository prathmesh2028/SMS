const express = require('express');
const { getMyChildren } = require('../controllers/parent.controller');
const { verifyToken, checkRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['parent']));

router.get('/children', getMyChildren);

module.exports = router;
