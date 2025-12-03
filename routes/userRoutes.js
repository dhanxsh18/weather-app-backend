const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getProfile, updateTracked } = require('../controllers/userController');

router.get('/profile', auth, getProfile);
router.post('/tracked', auth, updateTracked);

module.exports = router;
