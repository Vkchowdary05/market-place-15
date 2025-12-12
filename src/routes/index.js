const express = require('express');
const authRoutes = require('./authRoutes');
const sellerRoutes = require('./sellerRoutes');
const deliveryRoutes = require('./deliveryRoutes');
const salesmanRoutes = require('./salesmanRoutes');
const customerRoutes = require('./customerRoutes');
const paymentRoutes = require('./paymentRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/seller', sellerRoutes);
router.use('/delivery', deliveryRoutes);
router.use('/salesman', salesmanRoutes);
router.use('/customer', customerRoutes);
router.use('/payments', paymentRoutes);

module.exports = router;