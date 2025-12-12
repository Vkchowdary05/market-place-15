'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ProofOfDelivery', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      orderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Order',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      deliveryPersonId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'DeliveryPerson',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      proofType: {
        type: Sequelize.ENUM('image', 'signature'),
        allowNull: false
      },
      proofUrl: {
        type: Sequelize.STRING,
        allowNull: false
      },
      uploadedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    await queryInterface.addIndex('ProofOfDelivery', ['orderId'], { unique: true });
    await queryInterface.addIndex('ProofOfDelivery', ['deliveryPersonId']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('ProofOfDelivery');
  }
};