const customerService = require('../services/customerService');
const { successResponse, errorResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const profile = await customerService.getCustomerProfile(req.user.id);
    return successResponse(res, profile, 'Profile fetched successfully');
  } catch (error) {
    next(error);
  }
};

const searchSellers = async (req, res, next) => {
  try {
    const { city, area, pincode } = req.query;
    const sellers = await customerService.searchSellers(city, area, pincode);
    return successResponse(res, sellers, 'Sellers fetched successfully');
  } catch (error) {
    next(error);
  }
};

const placeOrder = async (req, res, next) => {
  try {
    const order = await customerService.placeOrder(req.user.id, req.body);
    return successResponse(res, order, 'Order placed successfully', 201);
  } catch (error) {
    next(error);
  }
};

const trackOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await customerService.trackOrder(orderId, req.user.id);
    return successResponse(res, order, 'Order details fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getOrderHistory = async (req, res, next) => {
  try {
    const { status, fromDate } = req.query;
    const orders = await customerService.getOrderHistory(req.user.id, {
      status,
      fromDate
    });
    return successResponse(res, orders, 'Order history fetched successfully');
  } catch (error) {
    next(error);
  }
};

const raiseComplaint = async (req, res, next) => {
  try {
    const complaint = await customerService.raiseComplaint(req.user.id, req.body);
    return successResponse(res, complaint, 'Complaint raised successfully', 201);
  } catch (error) {
    next(error);
  }
};

const getComplaintHistory = async (req, res, next) => {
  try {
    const complaints = await customerService.getComplaintHistory(req.user.id);
    return successResponse(res, complaints, 'Complaint history fetched successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  searchSellers,
  placeOrder,
  trackOrder,
  getOrderHistory,
  raiseComplaint,
  getComplaintHistory
};