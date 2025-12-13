const { ORDER_STATUS } = require('../config/constants');

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    sellerId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    deliveryPersonId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM(
        ORDER_STATUS.PENDING,
        ORDER_STATUS.ACCEPTED,
        ORDER_STATUS.REJECTED,
        ORDER_STATUS.PARTIALLY_ACCEPTED,
        ORDER_STATUS.PACKED,
        ORDER_STATUS.DISPATCHED,
        ORDER_STATUS.OUT_FOR_DELIVERY,
        ORDER_STATUS.DELIVERED,
        ORDER_STATUS.RETURNED
      ),
      defaultValue: ORDER_STATUS.PENDING
    },
    deliveryAddress: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    orderDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    deliveryDate: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'Order',
    freezeTableName: true
  });
  
  return Order;
};