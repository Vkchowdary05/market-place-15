const { sequelize, DeliveryPerson, Order, OrderItem, Customer, Seller, Product, ProofOfDelivery } = require('../models');
const { DELIVERY_STATUS, ORDER_STATUS } = require('../config/constants');
const { optimizeDeliveryRoute } = require('../utils/aiHelper');

const getDeliveryPersonProfile = async (userId) => {
  const deliveryPerson = await DeliveryPerson.findOne({ where: { userId } });
  if (!deliveryPerson) throw new Error('Delivery person not found');
  return deliveryPerson;
};

const getAssignedOrders = async (userId, status) => {
  const deliveryPerson = await getDeliveryPersonProfile(userId);
  
  const whereClause = { deliveryPersonId: deliveryPerson.id };
  if (status) {
    whereClause.status = status;
  } else {
    whereClause.status = {
      [require('sequelize').Op.in]: [
        ORDER_STATUS.DISPATCHED,
        ORDER_STATUS.OUT_FOR_DELIVERY,
        ORDER_STATUS.DELIVERED
      ]
    };
  }
  
  const orders = await Order.findAll({
    where: whereClause,
    include: [
      {
        model: Customer,
        attributes: ['name', 'contactNumber', 'address', 'city', 'area', 'pincode']
      },
      {
        model: Seller,
        attributes: ['businessName', 'contactNumber', 'address']
      },
      {
        model: OrderItem,
        include: [{ model: Product, attributes: ['name', 'description'] }]
      }
    ],
    order: [['orderDate', 'ASC']]
  });
  
  return orders;
};

const updateDeliveryStatus = async (orderId, userId, status) => {
  const transaction = await sequelize.transaction();
  
  try {
    const deliveryPerson = await getDeliveryPersonProfile(userId);
    const order = await Order.findOne({
      where: { id: orderId, deliveryPersonId: deliveryPerson.id }
    });
    
    if (!order) throw new Error('Order not found or not assigned to you');
    
    const validTransitions = {
      [ORDER_STATUS.DISPATCHED]: [ORDER_STATUS.OUT_FOR_DELIVERY],
      [ORDER_STATUS.OUT_FOR_DELIVERY]: [ORDER_STATUS.DELIVERED, ORDER_STATUS.RETURNED],
      [ORDER_STATUS.DELIVERED]: [],
      [ORDER_STATUS.RETURNED]: []
    };
    
    if (!validTransitions[order.status]?.includes(status)) {
      throw new Error('Invalid status transition');
    }
    
    const updateData = { status };
    if (status === ORDER_STATUS.DELIVERED) {
      updateData.deliveryDate = new Date();
    }
    
    await order.update(updateData, { transaction });
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const uploadProofOfDelivery = async (orderId, userId, proofType, proofUrl) => {
  const transaction = await sequelize.transaction();
  
  try {
    const deliveryPerson = await getDeliveryPersonProfile(userId);
    const order = await Order.findOne({
      where: { id: orderId, deliveryPersonId: deliveryPerson.id }
    });
    
    if (!order) throw new Error('Order not found');
    if (order.status !== ORDER_STATUS.DELIVERED) {
      throw new Error('Proof can only be uploaded for delivered orders');
    }
    
    const proof = await ProofOfDelivery.create({
      orderId,
      deliveryPersonId: deliveryPerson.id,
      proofType,
      proofUrl
    }, { transaction });
    
    await transaction.commit();
    return proof;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const getOptimizedRoute = async (userId) => {
  const deliveryPerson = await getDeliveryPersonProfile(userId);
  
  const orders = await Order.findAll({
    where: {
      deliveryPersonId: deliveryPerson.id,
      status: {
        [require('sequelize').Op.in]: [ORDER_STATUS.DISPATCHED, ORDER_STATUS.OUT_FOR_DELIVERY]
      }
    },
    include: [
      { model: Customer, attributes: ['name', 'address', 'pincode', 'city'] }
    ]
  });
  
  const orderData = orders.map(order => ({
    orderId: order.id,
    orderNumber: order.orderNumber,
    customerName: order.Customer.name,
    deliveryAddress: order.deliveryAddress,
    deliveryPincode: order.Customer.pincode,
    status: order.status
  }));
  
  const optimizedRoute = optimizeDeliveryRoute(orderData, '000000');
  
  return optimizedRoute;
};

const getDailyPerformance = async (userId, date) => {
  const deliveryPerson = await getDeliveryPersonProfile(userId);
  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(date);
  endDate.setHours(23, 59, 59, 999);
  
  const { Op } = require('sequelize');
  
  const delivered = await Order.count({
    where: {
      deliveryPersonId: deliveryPerson.id,
      status: ORDER_STATUS.DELIVERED,
      deliveryDate: { [Op.between]: [startDate, endDate] }
    }
  });
  
  const returned = await Order.count({
    where: {
      deliveryPersonId: deliveryPerson.id,
      status: ORDER_STATUS.RETURNED,
      updatedAt: { [Op.between]: [startDate, endDate] }
    }
  });
  
  const pending = await Order.count({
    where: {
      deliveryPersonId: deliveryPerson.id,
      status: { [Op.in]: [ORDER_STATUS.DISPATCHED, ORDER_STATUS.OUT_FOR_DELIVERY] }
    }
  });
  
  return {
    date,
    delivered,
    returned,
    pending,
    total: delivered + returned + pending
  };
};

module.exports = {
  getDeliveryPersonProfile,
  getAssignedOrders,
  updateDeliveryStatus,
  uploadProofOfDelivery,
  getOptimizedRoute,
  getDailyPerformance
};
