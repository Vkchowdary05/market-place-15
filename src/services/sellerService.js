const { sequelize, Seller, Product, Order, OrderItem, DeliveryPerson, Customer } = require('../models');
const { ORDER_STATUS } = require('../config/constants');
const { Op } = require('sequelize');

const getSellerProfile = async (userId) => {
  const seller = await Seller.findOne({ where: { userId } });
  if (!seller) throw new Error('Seller not found');
  return seller;
};

const getDashboard = async (userId, filters = {}) => {
  const seller = await getSellerProfile(userId);
  
  const whereClause = { sellerId: seller.id };
  if (filters.status) whereClause.status = filters.status;
  if (filters.fromDate) whereClause.orderDate = { [Op.gte]: new Date(filters.fromDate) };
  if (filters.toDate) whereClause.orderDate = { [Op.lte]: new Date(filters.toDate) };
  
  const orders = await Order.findAll({
    where: whereClause,
    include: [
      { model: Customer, attributes: ['name', 'contactNumber', 'address'] },
      { model: OrderItem, include: [{ model: Product, attributes: ['name', 'price'] }] },
      { model: DeliveryPerson, attributes: ['name', 'contactNumber'] }
    ],
    order: [['orderDate', 'DESC']]
  });
  
  return orders;
};

const acceptOrder = async (orderId, userId, itemDecisions = []) => {
  const transaction = await sequelize.transaction();
  
  try {
    const seller = await getSellerProfile(userId);
    const order = await Order.findOne({ where: { id: orderId, sellerId: seller.id } });
    
    if (!order) throw new Error('Order not found');
    if (order.status !== ORDER_STATUS.PENDING) throw new Error('Order cannot be accepted');
    
    const orderItems = await OrderItem.findAll({ where: { orderId } });
    
    let allAccepted = true;
    for (const item of orderItems) {
      const decision = itemDecisions.find(d => d.itemId === item.id);
      if (decision) {
        await item.update({ status: decision.status }, { transaction });
        if (decision.status === 'rejected') allAccepted = false;
      } else {
        await item.update({ status: 'accepted' }, { transaction });
      }
    }
    
    const newStatus = allAccepted ? ORDER_STATUS.ACCEPTED : ORDER_STATUS.PARTIALLY_ACCEPTED;
    await order.update({ status: newStatus }, { transaction });
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const rejectOrder = async (orderId, userId, reason) => {
  const transaction = await sequelize.transaction();
  
  try {
    const seller = await getSellerProfile(userId);
    const order = await Order.findOne({ where: { id: orderId, sellerId: seller.id } });
    
    if (!order) throw new Error('Order not found');
    if (order.status !== ORDER_STATUS.PENDING) throw new Error('Order cannot be rejected');
    
    await order.update({ status: ORDER_STATUS.REJECTED }, { transaction });
    await OrderItem.update({ status: 'rejected' }, { where: { orderId }, transaction });
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const updateOrderStatus = async (orderId, userId, status) => {
  const transaction = await sequelize.transaction();
  
  try {
    const seller = await getSellerProfile(userId);
    const order = await Order.findOne({ where: { id: orderId, sellerId: seller.id } });
    
    if (!order) throw new Error('Order not found');
    
    await order.update({ status }, { transaction });
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const assignDeliveryPerson = async (orderId, userId, deliveryPersonId) => {
  const transaction = await sequelize.transaction();
  
  try {
    const seller = await getSellerProfile(userId);
    const order = await Order.findOne({ where: { id: orderId, sellerId: seller.id } });
    
    if (!order) throw new Error('Order not found');
    
    const deliveryPerson = await DeliveryPerson.findByPk(deliveryPersonId);
    if (!deliveryPerson) throw new Error('Delivery person not found');
    
    await order.update({ 
      deliveryPersonId,
      status: ORDER_STATUS.DISPATCHED
    }, { transaction });
    
    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const getProducts = async (userId, filters = {}) => {
  const seller = await getSellerProfile(userId);
  
  const whereClause = { sellerId: seller.id };
  if (filters.isActive !== undefined) whereClause.isActive = filters.isActive;
  if (filters.category) whereClause.category = filters.category;
  
  const products = await Product.findAll({ where: whereClause });
  return products;
};

const createProduct = async (userId, productData) => {
  const seller = await getSellerProfile(userId);
  const product = await Product.create({ ...productData, sellerId: seller.id });
  return product;
};

const updateProduct = async (productId, userId, productData) => {
  const seller = await getSellerProfile(userId);
  const product = await Product.findOne({ where: { id: productId, sellerId: seller.id } });
  
  if (!product) throw new Error('Product not found');
  
  await product.update(productData);
  return product;
};

const deleteProduct = async (productId, userId) => {
  const seller = await getSellerProfile(userId);
  const product = await Product.findOne({ where: { id: productId, sellerId: seller.id } });
  
  if (!product) throw new Error('Product not found');
  
  await product.destroy();
  return { message: 'Product deleted successfully' };
};

const toggleProductStatus = async (productId, userId) => {
  const seller = await getSellerProfile(userId);
  const product = await Product.findOne({ where: { id: productId, sellerId: seller.id } });
  
  if (!product) throw new Error('Product not found');
  
  await product.update({ isActive: !product.isActive });
  return product;
};

module.exports = {
  getSellerProfile,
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