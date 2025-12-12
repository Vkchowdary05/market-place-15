const deliveryService = require('../services/deliveryService');
const { successResponse, errorResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const profile = await deliveryService.getDeliveryPersonProfile(req.user.id);
    return successResponse(res, profile, 'Profile fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getAssignedOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const orders = await deliveryService.getAssignedOrders(req.user.id, status);
    return successResponse(res, orders, 'Assigned orders fetched successfully');
  } catch (error) {
    next(error);
  }
};

const updateDeliveryStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    
    const order = await deliveryService.updateDeliveryStatus(
      orderId,
      req.user.id,
      status
    );
    return successResponse(res, order, 'Delivery status updated successfully');
  } catch (error) {
    next(error);
  }
};

const uploadProofOfDelivery = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { proofType, proofUrl } = req.body;
    
    const proof = await deliveryService.uploadProofOfDelivery(
      orderId,
      req.user.id,
      proofType,
      proofUrl
    );
    return successResponse(res, proof, 'Proof of delivery uploaded successfully', 201);
  } catch (error) {
    next(error);
  }
};

const getOptimizedRoute = async (req, res, next) => {
  try {
    const route = await deliveryService.getOptimizedRoute(req.user.id);
    return successResponse(res, route, 'Optimized route generated successfully');
  } catch (error) {
    next(error);
  }
};

const getDailyPerformance = async (req, res, next) => {
  try {
    const { date } = req.query;
    const performance = await deliveryService.getDailyPerformance(
      req.user.id,
      date || new Date().toISOString().split('T')[0]
    );
    return successResponse(res, performance, 'Performance data fetched successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  getAssignedOrders,
  updateDeliveryStatus,
  uploadProofOfDelivery,
  getOptimizedRoute,
  getDailyPerformance
};
