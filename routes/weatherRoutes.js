const express = require('express');
const router = express.Router();
const { getByCity, getMultiple } = require('../controllers/weatherController');

router.get('/city', getByCity);
router.get('/multiple', getMultiple);

module.exports = router;
