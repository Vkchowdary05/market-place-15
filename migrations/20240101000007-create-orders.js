'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Order', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      orderNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      customerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Customer',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      sellerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Seller',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      deliveryPersonId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'DeliveryPerson',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      totalAmount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM(
          'pending', 'accepted', 'rejected', 'partially_accepted',
          'packed', 'dispatched', 'out_for_delivery', 'delivered', 'returned'
        ),
        defaultValue: 'pending'
      },
      deliveryAddress: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      orderDate: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      deliveryDate: {
        type: Sequelize.DATE,
        allowNull: true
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

    await queryInterface.addIndex('Order', ['orderNumber']);
    await queryInterface.addIndex('Order', ['customerId']);
    await queryInterface.addIndex('Order', ['sellerId']);
    await queryInterface.addIndex('Order', ['deliveryPersonId']);
    await queryInterface.addIndex('Order', ['status']);
    await queryInterface.addIndex('Order', ['orderDate']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('Order');
  }
};
