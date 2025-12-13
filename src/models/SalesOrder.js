const { SALES_ORDER_STATUS } = require('../config/constants');

module.exports = (sequelize, DataTypes) => {
  const SalesOrder = sequelize.define('SalesOrder', {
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
    salesmanId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    storeId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM(
        SALES_ORDER_STATUS.PENDING,
        SALES_ORDER_STATUS.CONFIRMED,
        SALES_ORDER_STATUS.DISPATCHED,
        SALES_ORDER_STATUS.DELIVERED
      ),
      defaultValue: SALES_ORDER_STATUS.PENDING
    },
    orderDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    remarks: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'SalesOrder',
    freezeTableName: true
  });
  
  return SalesOrder;
};
