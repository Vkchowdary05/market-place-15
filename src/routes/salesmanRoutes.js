const express = require('express');
const { body } = require('express-validator');
const salesmanController = require('../controllers/salesmanController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validator');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(authenticate, authorize(ROLES.SALESMAN));

/**
 * @swagger
 * /api/salesman/profile:
 *   get:
 *     tags: [Salesman]
 *     summary: Get salesman profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */
router.get('/profile', salesmanController.getProfile);

/**
 * @swagger
 * /api/salesman/routes:
 *   get:
 *     tags: [Salesman]
 *     summary: Get assigned routes/beats
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Assigned routes fetched successfully
 */
router.get('/routes', salesmanController.getAssignedRoutes);

/**
 * @swagger
 * /api/salesman/routes/{routeId}/stores:
 *   get:
 *     tags: [Salesman]
 *     summary: Get stores in a route
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: routeId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Stores fetched successfully
 */
router.get('/routes/:routeId/stores', salesmanController.getStoresInRoute);

/**
 * @swagger
 * /api/salesman/attendance:
 *   post:
 *     tags: [Salesman]
 *     summary: Mark attendance for the day
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               remarks:
 *                 type: string
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 */
router.post('/attendance', salesmanController.markAttendance);

/**
 * @swagger
 * /api/salesman/attendance/checkout:
 *   put:
 *     tags: [Salesman]
 *     summary: Check out for the day
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               remarks:
 *                 type: string
 *     responses:
 *       200:
 *         description: Checked out successfully
 */
router.put('/attendance/checkout', salesmanController.checkOutAttendance);

/**
 * @swagger
 * /api/salesman/visits:
 *   post:
 *     tags: [Salesman]
 *     summary: Log store visit
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - storeId
 *             properties:
 *               storeId:
 *                 type: string
 *               feedback:
 *                 type: string
 *               remarks:
 *                 type: string
 *     responses:
 *       201:
 *         description: Store visit logged successfully
 */
router.post(
  '/visits',
  [
    body('storeId').notEmpty().withMessage('Store ID is required'),
    validate
  ],
  salesmanController.logStoreVisit
);

/**
 * @swagger
 * /api/salesman/sales-orders:
 *   post:
 *     tags: [Salesman]
 *     summary: Create secondary sales order
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - storeId
 *               - totalAmount
 *             properties:
 *               storeId:
 *                 type: string
 *               totalAmount:
 *                 type: number
 *               remarks:
 *                 type: string
 *     responses:
 *       201:
 *         description: Sales order created successfully
 */
router.post(
  '/sales-orders',
  [
    body('storeId').notEmpty().withMessage('Store ID is required'),
    body('totalAmount').isFloat({ min: 0 }).withMessage('Valid total amount is required'),
    validate
  ],
  salesmanController.createSalesOrder
);

/**
 * @swagger
 * /api/salesman/sales-orders:
 *   get:
 *     tags: [Salesman]
 *     summary: Get sales orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: storeId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sales orders fetched successfully
 */
router.get('/sales-orders', salesmanController.getSalesOrders);

/**
 * @swagger
 * /api/salesman/performance:
 *   get:
 *     tags: [Salesman]
 *     summary: Get performance summary
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Performance summary fetched successfully
 */
router.get('/performance', salesmanController.getPerformanceSummary);

module.exports = router;
