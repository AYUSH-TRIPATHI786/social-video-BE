const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

router.get('/:userId', authMiddleware, userController.getUser);
router.put('/me', authMiddleware, userController.updateUser);

module.exports = router;