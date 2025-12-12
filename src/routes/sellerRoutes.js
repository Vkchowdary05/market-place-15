const express = require('express');
const { body, param } = require('express-validator');
const sellerController = require('../controllers/sellerController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validator');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(authenticate, authorize(ROLES.SELLER));

/**
 * @swagger
 * /api/seller/profile:
 *   get:
 *     tags: [Seller]
 *     summary: Get seller profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */
router.get('/profile', sellerController.getProfile);

/**
 * @swagger
 * /api/seller/dashboard:
 *   get:
 *     tags: [Seller]
 *     summary: Get seller dashboard with orders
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
 *       - in: query
 *         name: toDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Dashboard data fetched successfully
 */
router.get('/dashboard', sellerController.getDashboard);

/**
 * @swagger
 * /api/seller/orders/{orderId}/accept:
 *   put:
 *     tags: [Seller]
 *     summary: Accept order (with optional partial acceptance)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               itemDecisions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     itemId:
 *                       type: string
 *                     status:
 *                       type: string
 *                       enum: [accepted, rejected]
 *     responses:
 *       200:
 *         description: Order accepted successfully
 */
router.put('/orders/:orderId/accept', sellerController.acceptOrder);

/**
 * @swagger
 * /api/seller/orders/{orderId}/reject:
 *   put:
 *     tags: [Seller]
 *     summary: Reject order
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order rejected successfully
 */
router.put('/orders/:orderId/reject', sellerController.rejectOrder);

/**
 * @swagger
 * /api/seller/orders/{orderId}/status:
 *   put:
 *     tags: [Seller]
 *     summary: Update order status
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
 *                 enum: [packed, dispatched]
 *     responses:
 *       200:
 *         description: Order status updated successfully
 */
router.put(
  '/orders/:orderId/status',
  [
    body('status').notEmpty().withMessage('Status is required'),
    validate
  ],
  sellerController.updateOrderStatus
);

/**
 * @swagger
 * /api/seller/orders/{orderId}/assign-delivery:
 *   post:
 *     tags: [Seller]
 *     summary: Assign delivery person to order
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
 *               - deliveryPersonId
 *             properties:
 *               deliveryPersonId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Delivery person assigned successfully
 */
router.post(
  '/orders/:orderId/assign-delivery',
  [
    body('deliveryPersonId').notEmpty().withMessage('Delivery person ID is required'),
    validate
  ],
  sellerController.assignDeliveryPerson
);

/**
 * @swagger
 * /api/seller/products:
 *   get:
 *     tags: [Seller]
 *     summary: Get all products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Products fetched successfully
 */
router.get('/products', sellerController.getProducts);

/**
 * @swagger
 * /api/seller/products:
 *   post:
 *     tags: [Seller]
 *     summary: Create new product
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - stock
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               category:
 *                 type: string
 *     responses:
 *       201:
 *         description: Product created successfully
 */
router.post(
  '/products',
  [
    body('name').notEmpty().withMessage('Product name is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
    body('stock').isInt({ min: 0 }).withMessage('Valid stock is required'),
    validate
  ],
  sellerController.createProduct
);

/**
 * @swagger
 * /api/seller/products/{productId}:
 *   put:
 *     tags: [Seller]
 *     summary: Update product
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product updated successfully
 */
router.put('/products/:productId', sellerController.updateProduct);

/**
 * @swagger
 * /api/seller/products/{productId}:
 *   delete:
 *     tags: [Seller]
 *     summary: Delete product
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted successfully
 */
router.delete('/products/:productId', sellerController.deleteProduct);

/**
 * @swagger
 * /api/seller/products/{productId}/toggle-status:
 *   patch:
 *     tags: [Seller]
 *     summary: Toggle product active status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product status updated successfully
 */
router.patch('/products/:productId/toggle-status', sellerController.toggleProductStatus);

module.exports = router;
