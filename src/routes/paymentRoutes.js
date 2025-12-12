const express = require('express');
const { body } = require('express-validator');
const paymentController = require('../controllers/paymentController');
const { authenticate } = require('../middlewares/auth');
const validate = require('../middlewares/validator');

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/payments/create-intent:
 *   post:
 *     tags: [Payments]
 *     summary: Create payment intent
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - amount
 *             properties:
 *               orderId:
 *                 type: string
 *               amount:
 *                 type: number
 *               currency:
 *                 type: string
 *                 default: INR
 *     responses:
 *       200:
 *         description: Payment intent created successfully
 */
router.post(
  '/create-intent',
  [
    body('orderId').notEmpty().withMessage('Order ID is required'),
    body('amount').isFloat({ min: 0.01 }).withMessage('Valid amount is required'),
    validate
  ],
  paymentController.createIntent
);

/**
 * @swagger
 * /api/payments/confirm:
 *   post:
 *     tags: [Payments]
 *     summary: Confirm payment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - transactionId
 *               - provider
 *             properties:
 *               orderId:
 *                 type: string
 *               transactionId:
 *                 type: string
 *               provider:
 *                 type: string
 *                 enum: [razorpay, stripe]
 *     responses:
 *       200:
 *         description: Payment confirmed successfully
 */
router.post(
  '/confirm',
  [
    body('orderId').notEmpty().withMessage('Order ID is required'),
    body('transactionId').notEmpty().withMessage('Transaction ID is required'),
    body('provider').isIn([ 'razorpay', 'stripe' ]).withMessage('Valid provider is required'),
    validate
  ],
  paymentController.confirmPayment
);

/**
 * @swagger
 * /api/payments/methods:
 *   get:
 *     tags: [Payments]
 *     summary: Get available payment methods
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payment methods fetched successfully
 */
router.get('/methods', paymentController.getPaymentMethods);

module.exports = router;
