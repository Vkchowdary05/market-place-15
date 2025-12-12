const sellerService = require('../services/sellerService');
const { successResponse, errorResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const profile = await sellerService.getSellerProfile(req.user.id);
    return successResponse(res, profile, 'Profile fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getDashboard = async (req, res, next) => {
  try {
    const { status, fromDate, toDate } = req.query;
    const orders = await sellerService.getDashboard(req.user.id, {
      status,
      fromDate,
      toDate
    });
    return successResponse(res, orders, 'Dashboard data fetched successfully');
  } catch (error) {
    next(error);
  }
};

const acceptOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { itemDecisions } = req.body;
    
    const order = await sellerService.acceptOrder(orderId, req.user.id, itemDecisions);
    return successResponse(res, order, 'Order accepted successfully');
  } catch (error) {
    next(error);
  }
};

const rejectOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { reason } = req.body;
    
    const order = await sellerService.rejectOrder(orderId, req.user.id, reason);
    return successResponse(res, order, 'Order rejected successfully');
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    
    const order = await sellerService.updateOrderStatus(orderId, req.user.id, status);
    return successResponse(res, order, 'Order status updated successfully');
  } catch (error) {
    next(error);
  }
};

const assignDeliveryPerson = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { deliveryPersonId } = req.body;
    
    const order = await sellerService.assignDeliveryPerson(
      orderId,
      req.user.id,
      deliveryPersonId
    );
    return successResponse(res, order, 'Delivery person assigned successfully');
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const { isActive, category } = req.query;
    const products = await sellerService.getProducts(req.user.id, {
      isActive,
      category
    });
    return successResponse(res, products, 'Products fetched successfully');
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = await sellerService.createProduct(req.user.id, req.body);
    return successResponse(res, product, 'Product created successfully', 201);
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await sellerService.updateProduct(productId, req.user.id, req.body);
    return successResponse(res, product, 'Product updated successfully');
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const result = await sellerService.deleteProduct(productId, req.user.id);
    return successResponse(res, result, 'Product deleted successfully');
  } catch (error) {
    next(error);
  }
};

const toggleProductStatus = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await sellerService.toggleProductStatus(productId, req.user.id);
    return successResponse(res, product, 'Product status updated successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  getDashboard,
  acceptOrder,
  rejectOrder,
  updateOrderStatus,
  assignDeliveryPerson,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus
};