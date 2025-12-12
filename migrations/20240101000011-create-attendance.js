'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Attendance', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      salesmanId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Salesman',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      checkInTime: {
        type: Sequelize.DATE,
        allowNull: false
      },
      checkOutTime: {
        type: Sequelize.DATE,
        allowNull: true
      },
      remarks: {
        type: Sequelize.TEXT,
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

    await queryInterface.addIndex('Attendance', ['salesmanId']);
    await queryInterface.addIndex('Attendance', ['date']);
    await queryInterface.addIndex('Attendance', ['salesmanId', 'date'], { unique: true });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('Attendance');
  }
};
