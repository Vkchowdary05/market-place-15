const express = require('express');
const { body } = require('express-validator');
const customerController = require('../controllers/customerController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validator');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(authenticate, authorize(ROLES.CUSTOMER));

/**
 * @swagger
 * /api/customer/profile:
 *   get:
 *     tags: [Customer]
 *     summary: Get customer profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */
router.get('/profile', customerController.getProfile);

/**
 * @swagger
 * /api/customer/sellers:
 *   get:
 *     tags: [Customer]
 *     summary: Search sellers by location
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *       - in: query
 *         name: area
 *         schema:
 *           type: string
 *       - in: query
 *         name: pincode
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sellers fetched successfully
 */
router.get('/sellers', customerController.searchSellers);

/**
 * @swagger
 * /api/customer/orders:
 *   post:
 *     tags: [Customer]
 *     summary: Place new order
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sellerId
 *               - items
 *             properties:
 *               sellerId:
 *                 type: string
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                     quantity:
 *                       type: integer
 *               deliveryAddress:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order placed successfully
 */
router.post(
  '/orders',
  [
    body('sellerId').notEmpty().withMessage('Seller ID is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    validate
  ],
  customerController.placeOrder
);

/**
 * @swagger
 * /api/customer/orders/{orderId}:
 *   get:
 *     tags: [Customer]
 *     summary: Track order status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order details fetched successfully
 */
router.get('/orders/:orderId', customerController.trackOrder);

/**
 * @swagger
 * /api/customer/orders:
 *   get:
 *     tags: [Customer]
 *     summary: Get order history
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: fromDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Order history fetched successfully
 */
router.get('/orders', customerController.getOrderHistory);

/**
 * @swagger
 * /api/customer/complaints:
 *   post:
 *     tags: [Customer]
 *     summary: Raise complaint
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
 *               - description
 *             properties:
 *               orderId:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [damaged, late, wrong_item, others]
 *               description:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *     responses:
 *       201:
 *         description: Complaint raised successfully
 */
router.post(
  '/complaints',
  [
    body('orderId').notEmpty().withMessage('Order ID is required'),
    body('description').notEmpty().withMessage('Description is required'),
    validate
  ],
  customerController.raiseComplaint
);

/**
 * @swagger
 * /api/customer/complaints:
 *   get:
 *     tags: [Customer]
 *     summary: Get complaint history
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Complaint history fetched successfully
 */
router.get('/complaints', customerController.getComplaintHistory);

module.exports = router;
