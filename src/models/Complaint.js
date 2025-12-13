const { COMPLAINT_CATEGORY, COMPLAINT_STATUS } = require('../config/constants');

module.exports = (sequelize, DataTypes) => {
  const Complaint = sequelize.define('Complaint', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    category: {
      type: DataTypes.ENUM(
        COMPLAINT_CATEGORY.DAMAGED,
        COMPLAINT_CATEGORY.LATE,
        COMPLAINT_CATEGORY.WRONG_ITEM,
        COMPLAINT_CATEGORY.OTHERS
      ),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM(
        COMPLAINT_STATUS.OPEN,
        COMPLAINT_STATUS.IN_PROGRESS,
        COMPLAINT_STATUS.RESOLVED,
        COMPLAINT_STATUS.CLOSED
      ),
      defaultValue: COMPLAINT_STATUS.OPEN
    }
  }, {
    tableName: 'Complaint',
    freezeTableName: true
  });
  
  return Complaint;
};