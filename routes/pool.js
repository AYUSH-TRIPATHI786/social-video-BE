const express = require('express');
const router = express.Router();
const poolController = require('../controllers/poolController');
const authMiddleware = require('../middleware/auth');

router.get('/profiles', authMiddleware, poolController.getProfiles);
router.post('/add', authMiddleware, poolController.addToPool);
router.get('/my-pool', authMiddleware, poolController.getPool);
router.get('/incoming', authMiddleware, poolController.getIncoming);
router.get('/matches', authMiddleware, poolController.getMatches);
router.get('/mutual/:targetId', authMiddleware, poolController.checkMutual);
router.post('/report', authMiddleware, poolController.reportUser);

module.exports = router;