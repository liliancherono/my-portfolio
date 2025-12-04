const express = require('express');
const { subscribe, getSubscriptions } = require('../controllers/subscriptionController');

const router = express.Router();

router.post('/subscribe', subscribe);
router.get('/subscriptions', getSubscriptions);

module.exports = router;