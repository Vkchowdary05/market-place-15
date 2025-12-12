const { sequelize, Customer, Seller, Product, Order, OrderItem, Complaint, DeliveryPerson } = require('../models');
const { ORDER_STATUS } = require('../config/constants');
const { recommendSellers, categorizeComplaint } = require('../utils/aiHelper');
const { Op } = require('sequelize');

const getCustomerProfile = async (userId) => {
  const customer = await Customer.findOne({ where: { userId } });
  if (!customer) throw new Error('Customer not found');
  return customer;
};

const searchSellers = async (city, area, pincode) => {
  const whereClause = { isVerified: true };
  if (city) whereClause.city = city;
  if (area) whereClause.area = area;
  if (pincode) whereClause.pincode = pincode;
  
  const sellers = await Seller.findAll({
    where: whereClause,
    include: [{
      model: Product,
      where: { isActive: true },
      required: false
    }]
  });
  
  if (process.env.ENABLE_AI_FEATURES === 'true' && pincode) {
    return recommendSellers(sellers, pincode, []);
  }
  
  return sellers;
};

const placeOrder = async (userId, orderData) => {
  const transaction = await sequelize.transaction();
  
  try {
    const customer = await getCustomerProfile(userId);
    
    const { sellerId, items, deliveryAddress } = orderData;
    
    const seller = await Seller.findByPk(sellerId);
    if (!seller) throw new Error('Seller not found');
    
    let totalAmount = 0;
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product || !product.isActive) {
        throw new Error(`Product ${item.productId} not available`);
      }
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }
      totalAmount += parseFloat(product.price) * item.quantity;
    }
    
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const order = await Order.create({
      orderNumber,
      customerId: customer.id,
      sellerId,
      totalAmount,
      deliveryAddress: deliveryAddress || customer.address,
      status: ORDER_STATUS.PENDING
    }, { transaction });
    
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: product.price
      }, { transaction });
      
      await product.decrement('stock', { by: item.quantity, transaction });
    }
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const trackOrder = async (orderId, userId) => {
  const customer = await getCustomerProfile(userId);
  
  const order = await Order.findOne({
    where: { id: orderId, customerId: customer.id },
    include: [
      {
        model: Seller,
        attributes: ['businessName', 'contactNumber']
      },
      {
        model: DeliveryPerson,
        attributes: ['name', 'contactNumber', 'vehicleType', 'vehicleNumber']
      },
      {
        model: OrderItem,
        include: [{ model: Product, attributes: ['name', 'description'] }]
      }
    ]
  });
  
  if (!order) throw new Error('Order not found');
  
  return order;
};

const getOrderHistory = async (userId, filters = {}) => {
  const customer = await getCustomerProfile(userId);
  
  const whereClause = { customerId: customer.id };
  if (filters.status) whereClause.status = filters.status;
  if (filters.fromDate) {
    whereClause.orderDate = { [Op.gte]: new Date(filters.fromDate) };
  }
  
  const orders = await Order.findAll({
    where: whereClause,
    include: [
      { model: Seller, attributes: ['businessName'] },
      { model: OrderItem, include: [{ model: Product, attributes: ['name'] }] }
    ],
    order: [['orderDate', 'DESC']]
  });
  
  return orders;
};

const raiseComplaint = async (userId, complaintData) => {
  const customer = await getCustomerProfile(userId);
  
  const order = await Order.findOne({
    where: { id: complaintData.orderId, customerId: customer.id }
  });
  
  if (!order) throw new Error('Order not found');
  if (order.status !== ORDER_STATUS.DELIVERED) {
    throw new Error('Complaints can only be raised for delivered orders');
  }
  
  let category = complaintData.category;
  if (process.env.ENABLE_AI_FEATURES === 'true' && !category) {
    const aiCategory = categorizeComplaint(complaintData.description);
    category = aiCategory.category;
  }
  
  const complaint = await Complaint.create({
    orderId: complaintData.orderId,
    customerId: customer.id,
    category: category || 'others',
    description: complaintData.description,
    imageUrl: complaintData.imageUrl || null
  });
  
  return complaint;
};

const getComplaintHistory = async (userId) => {
  const customer = await getCustomerProfile(userId);
  
  const complaints = await Complaint.findAll({
    where: { customerId: customer.id },
    include: [
      {
        model: Order,
        attributes: ['orderNumber', 'orderDate'],
        include: [{ model: Seller, attributes: ['businessName'] }]
      }
    ],
    order: [['createdAt', 'DESC']]
  });
  
  return complaints;
};

module.exports = {
  getCustomerProfile,
  searchSellers,
  placeOrder,
  trackOrder,
  getOrderHistory,
  raiseComplaint,
  getComplaintHistory
};
