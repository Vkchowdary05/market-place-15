const salesmanService = require('../services/salesmanService');
const { successResponse, errorResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const profile = await salesmanService.getSalesmanProfile(req.user.id);
    return successResponse(res, profile, 'Profile fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getAssignedRoutes = async (req, res, next) => {
  try {
    const routes = await salesmanService.getAssignedRoutes(req.user.id);
    return successResponse(res, routes, 'Assigned routes fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getStoresInRoute = async (req, res, next) => {
  try {
    const { routeId } = req.params;
    const stores = await salesmanService.getStoresInRoute(routeId);
    return successResponse(res, stores, 'Stores fetched successfully');
  } catch (error) {
    next(error);
  }
};

const markAttendance = async (req, res, next) => {
  try {
    const { remarks } = req.body;
    const attendance = await salesmanService.markAttendance(req.user.id, remarks);
    return successResponse(res, attendance, 'Attendance marked successfully', 201);
  } catch (error) {
    next(error);
  }
};

const checkOutAttendance = async (req, res, next) => {
  try {
    const { remarks } = req.body;
    const attendance = await salesmanService.checkOutAttendance(req.user.id, remarks);
    return successResponse(res, attendance, 'Checked out successfully');
  } catch (error) {
    next(error);
  }
};

const logStoreVisit = async (req, res, next) => {
  try {
    const { storeId, ...visitData } = req.body;
    const visit = await salesmanService.logStoreVisit(req.user.id, storeId, visitData);
    return successResponse(res, visit, 'Store visit logged successfully', 201);
  } catch (error) {
    next(error);
  }
};

const createSalesOrder = async (req, res, next) => {
  try {
    const order = await salesmanService.createSalesOrder(req.user.id, req.body);
    return successResponse(res, order, 'Sales order created successfully', 201);
  } catch (error) {
    next(error);
  }
};

const getPerformanceSummary = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const summary = await salesmanService.getPerformanceSummary(
      req.user.id,
      startDate,
      endDate
    );
    return successResponse(res, summary, 'Performance summary fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getSalesOrders = async (req, res, next) => {
  try {
    const { status, storeId } = req.query;
    const orders = await salesmanService.getSalesOrders(req.user.id, {
      status,
      storeId
    });
    return successResponse(res, orders, 'Sales orders fetched successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  getAssignedRoutes,
  getStoresInRoute,
  markAttendance,
  checkOutAttendance,
  logStoreVisit,
  createSalesOrder,
  getPerformanceSummary,
  getSalesOrders
};
