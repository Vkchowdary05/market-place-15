const { sequelize, Salesman, Route, Store, Attendance, SalesOrder } = require('../models');
const { Op } = require('sequelize');

const getSalesmanProfile = async (userId) => {
  const salesman = await Salesman.findOne({ where: { userId } });
  if (!salesman) throw new Error('Salesman not found');
  return salesman;
};

const getAssignedRoutes = async (userId) => {
  const salesman = await getSalesmanProfile(userId);
  
  const routes = await Route.findAll({
    include: [{
      model: Store,
      as: 'Stores'
    }]
  });
  
  return routes;
};

const getStoresInRoute = async (routeId) => {
  const stores = await Store.findAll({
    where: { routeId },
    include: [{ model: Route, attributes: ['name', 'city', 'area'] }]
  });
  
  return stores;
};

const markAttendance = async (userId, remarks = '') => {
  const salesman = await getSalesmanProfile(userId);
  const today = new Date().toISOString().split('T')[0];
  
  const existingAttendance = await Attendance.findOne({
    where: {
      salesmanId: salesman.id,
      date: today
    }
  });
  
  if (existingAttendance) {
    throw new Error('Attendance already marked for today');
  }
  
  const attendance = await Attendance.create({
    salesmanId: salesman.id,
    date: today,
    checkInTime: new Date(),
    remarks
  });
  
  return attendance;
};

const checkOutAttendance = async (userId, remarks = '') => {
  const salesman = await getSalesmanProfile(userId);
  const today = new Date().toISOString().split('T')[0];
  
  const attendance = await Attendance.findOne({
    where: {
      salesmanId: salesman.id,
      date: today
    }
  });
  
  if (!attendance) {
    throw new Error('No check-in found for today');
  }
  
  if (attendance.checkOutTime) {
    throw new Error('Already checked out');
  }
  
  await attendance.update({
    checkOutTime: new Date(),
    remarks: remarks || attendance.remarks
  });
  
  return attendance;
};

const logStoreVisit = async (userId, storeId, visitData) => {
  const salesman = await getSalesmanProfile(userId);
  
  const store = await Store.findByPk(storeId);
  if (!store) throw new Error('Store not found');
  
  return {
    salesmanId: salesman.id,
    storeId,
    visitTime: new Date(),
    ...visitData
  };
};

const createSalesOrder = async (userId, orderData) => {
  const transaction = await sequelize.transaction();
  
  try {
    const salesman = await getSalesmanProfile(userId);
    
    const store = await Store.findByPk(orderData.storeId);
    if (!store) throw new Error('Store not found');
    
    const orderNumber = `SO-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const salesOrder = await SalesOrder.create({
      orderNumber,
      salesmanId: salesman.id,
      storeId: orderData.storeId,
      totalAmount: orderData.totalAmount,
      remarks: orderData.remarks || ''
    }, { transaction });
    
    await transaction.commit();
    return salesOrder;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const getPerformanceSummary = async (userId, startDate, endDate) => {
  const salesman = await getSalesmanProfile(userId);
  
  const whereClause = { salesmanId: salesman.id };
  if (startDate && endDate) {
    whereClause.orderDate = {
      [Op.between]: [new Date(startDate), new Date(endDate)]
    };
  }
  
  const totalOrders = await SalesOrder.count({ where: whereClause });
  
  const totalSales = await SalesOrder.sum('totalAmount', { where: whereClause }) || 0;
  
  const attendanceCount = await Attendance.count({
    where: {
      salesmanId: salesman.id,
      date: {
        [Op.between]: [
          startDate || new Date(new Date().setDate(1)),
          endDate || new Date()
        ]
      }
    }
  });
  
  const storesCovered = await Store.count({
    include: [{
      model: SalesOrder,
      where: { salesmanId: salesman.id },
      required: true
    }]
  });
  
  return {
    totalOrders,
    totalSales: parseFloat(totalSales),
    attendanceDays: attendanceCount,
    storesCovered,
    period: { startDate, endDate }
  };
};

const getSalesOrders = async (userId, filters = {}) => {
  const salesman = await getSalesmanProfile(userId);
  
  const whereClause = { salesmanId: salesman.id };
  if (filters.status) whereClause.status = filters.status;
  if (filters.storeId) whereClause.storeId = filters.storeId;
  
  const orders = await SalesOrder.findAll({
    where: whereClause,
    include: [{ model: Store, attributes: ['name', 'ownerName', 'address'] }],
    order: [['orderDate', 'DESC']]
  });
  
  return orders;
};

module.exports = {
  getSalesmanProfile,
  getAssignedRoutes,
  getStoresInRoute,
  markAttendance,
  checkOutAttendance,
  logStoreVisit,
  createSalesOrder,
  getPerformanceSummary,
  getSalesOrders
};