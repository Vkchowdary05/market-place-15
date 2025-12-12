const express = require('express');
const { body } = require('express-validator');
const deliveryController = require('../controllers/deliveryController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validator');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(authenticate, authorize(ROLES.DELIVERY_PERSON));

/**
 * @swagger
 * /api/delivery/profile:
 *   get:
 *     tags: [DeliveryPerson]
 *     summary: Get delivery person profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */
router.get('/profile', deliveryController.getProfile);

/**
 * @swagger
 * /api/delivery/orders:
 *   get:
 *     tags: [DeliveryPerson]
 *     summary: Get assigned orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Assigned orders fetched successfully
 */
router.get('/orders', deliveryController.getAssignedOrders);

/**
 * @swagger
 * /api/delivery/orders/{orderId}/status:
 *   put:
 *     tags: [DeliveryPerson]
 *     summary: Update delivery status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [out_for_delivery, delivered, returned]
 *     responses:
 *       200:
 *         description: Delivery status updated successfully
 */
router.put(
  '/orders/:orderId/status',
  [
    body('status').notEmpty().withMessage('Status is required'),
    validate
  ],
  deliveryController.updateDeliveryStatus
);

/**
 * @swagger
 * /api/delivery/orders/{orderId}/proof:
 *   post:
 *     tags: [DeliveryPerson]
 *     summary: Upload proof of delivery
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - proofType
 *               - proofUrl
 *             properties:
 *               proofType:
 *                 type: string
 *                 enum: [image, signature]
 *               proofUrl:
 *                 type: string
 *     responses:
 *       201:
 *         description: Proof of delivery uploaded successfully
 */
router.post(
  '/orders/:orderId/proof',
  [
    body('proofType').isIn(['image', 'signature']).withMessage('Valid proof type is required'),
    body('proofUrl').notEmpty().withMessage('Proof URL is required'),
    validate
  ],
  deliveryController.uploadProofOfDelivery
);

/**
 * @swagger
 * /api/delivery/route:
 *   get:
 *     tags: [DeliveryPerson]
 *     summary: Get optimized delivery route
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Optimized route generated successfully
 */
router.get('/route', deliveryController.getOptimizedRoute);

/**
 * @swagger
 * /api/delivery/performance:
 *   get:
 *     tags: [DeliveryPerson]
 *     summary: Get daily performance summary
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Performance data fetched successfully
 */
router.get('/performance', deliveryController.getDailyPerformance);

module.exports = router;
