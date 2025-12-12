const paymentService = require('../services/paymentService');
const { successResponse, errorResponse } = require('../utils/response');

const createIntent = async (req, res, next) => {
  try {
    const { orderId, amount, currency = 'INR' } = req.body;

    const result = await paymentService.createIntent({
      orderId,
      amount,
      currency,
      userId: req.user.id
    });

    return successResponse(res, result, 'Payment intent created successfully');
  } catch (error) {
    next(error);
  }
};

const confirmPayment = async (req, res, next) => {
  try {
    const { orderId, transactionId, provider } = req.body;

    const result = await paymentService.confirmPayment({
      orderId,
      transactionId,
      provider,
      userId: req.user.id
    });

    return successResponse(res, result, 'Payment confirmed successfully');
  } catch (error) {
    next(error);
  }
};

const getPaymentMethods = async (req, res, next) => {
  try {
    const methods = await paymentService.getPaymentMethods();
    return successResponse(res, methods, 'Payment methods fetched successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIntent,
  confirmPayment,
  getPaymentMethods
};
