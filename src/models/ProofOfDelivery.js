const { PROOF_TYPE } = require('../config/constants');

module.exports = (sequelize, DataTypes) => {
  const ProofOfDelivery = sequelize.define('ProofOfDelivery', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    deliveryPersonId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    proofType: {
      type: DataTypes.ENUM(PROOF_TYPE.IMAGE, PROOF_TYPE.SIGNATURE),
      allowNull: false
    },
    proofUrl: {
      type: DataTypes.STRING,
      allowNull: false
    },
    uploadedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'ProofOfDelivery',
    freezeTableName: true
  });
  
  return ProofOfDelivery;
};