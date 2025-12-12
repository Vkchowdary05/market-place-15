const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  dbConfig
);

const User = require('./User')(sequelize, Sequelize.DataTypes);
const Seller = require('./Seller')(sequelize, Sequelize.DataTypes);
const Customer = require('./Customer')(sequelize, Sequelize.DataTypes);
const Salesman = require('./Salesman')(sequelize, Sequelize.DataTypes);
const DeliveryPerson = require('./DeliveryPerson')(sequelize, Sequelize.DataTypes);
const Product = require('./Product')(sequelize, Sequelize.DataTypes);
const Order = require('./Order')(sequelize, Sequelize.DataTypes);
const OrderItem = require('./OrderItem')(sequelize, Sequelize.DataTypes);
const Route = require('./Route')(sequelize, Sequelize.DataTypes);
const Store = require('./Store')(sequelize, Sequelize.DataTypes);
const Attendance = require('./Attendance')(sequelize, Sequelize.DataTypes);
const SalesOrder = require('./SalesOrder')(sequelize, Sequelize.DataTypes);
const Complaint = require('./Complaint')(sequelize, Sequelize.DataTypes);
const ProofOfDelivery = require('./ProofOfDelivery')(sequelize, Sequelize.DataTypes);

// Define relationships
User.hasOne(Seller, { foreignKey: 'userId' });
Seller.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(Customer, { foreignKey: 'userId' });
Customer.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(Salesman, { foreignKey: 'userId' });
Salesman.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(DeliveryPerson, { foreignKey: 'userId' });
DeliveryPerson.belongsTo(User, { foreignKey: 'userId' });

Seller.hasMany(Product, { foreignKey: 'sellerId' });
Product.belongsTo(Seller, { foreignKey: 'sellerId' });

Seller.hasMany(Order, { foreignKey: 'sellerId' });
Order.belongsTo(Seller, { foreignKey: 'sellerId' });

Customer.hasMany(Order, { foreignKey: 'customerId' });
Order.belongsTo(Customer, { foreignKey: 'customerId' });

DeliveryPerson.hasMany(Order, { foreignKey: 'deliveryPersonId' });
Order.belongsTo(DeliveryPerson, { foreignKey: 'deliveryPersonId' });

Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

Route.hasMany(Store, { foreignKey: 'routeId' });
Store.belongsTo(Route, { foreignKey: 'routeId' });

Salesman.hasMany(Attendance, { foreignKey: 'salesmanId' });
Attendance.belongsTo(Salesman, { foreignKey: 'salesmanId' });

Salesman.hasMany(SalesOrder, { foreignKey: 'salesmanId' });
SalesOrder.belongsTo(Salesman, { foreignKey: 'salesmanId' });

Store.hasMany(SalesOrder, { foreignKey: 'storeId' });
SalesOrder.belongsTo(Store, { foreignKey: 'storeId' });

Customer.hasMany(Complaint, { foreignKey: 'customerId' });
Complaint.belongsTo(Customer, { foreignKey: 'customerId' });

Order.hasMany(Complaint, { foreignKey: 'orderId' });
Complaint.belongsTo(Order, { foreignKey: 'orderId' });

Order.hasOne(ProofOfDelivery, { foreignKey: 'orderId' });
ProofOfDelivery.belongsTo(Order, { foreignKey: 'orderId' });

DeliveryPerson.hasMany(ProofOfDelivery, { foreignKey: 'deliveryPersonId' });
ProofOfDelivery.belongsTo(DeliveryPerson, { foreignKey: 'deliveryPersonId' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  Seller,
  Customer,
  Salesman,
  DeliveryPerson,
  Product,
  Order,
  OrderItem,
  Route,
  Store,
  Attendance,
  SalesOrder,
  Complaint,
  ProofOfDelivery
};
