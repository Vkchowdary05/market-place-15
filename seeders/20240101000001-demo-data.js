
'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const now = new Date();

    // Hash password for all users
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create User IDs
    const sellerUser1Id = uuidv4();
    const sellerUser2Id = uuidv4();
    const customerUser1Id = uuidv4();
    const customerUser2Id = uuidv4();
    const salesmanUser1Id = uuidv4();
    const deliveryUser1Id = uuidv4();

    // Create Profile IDs
    const seller1Id = uuidv4();
    const seller2Id = uuidv4();
    const customer1Id = uuidv4();
    const customer2Id = uuidv4();
    const salesman1Id = uuidv4();
    const delivery1Id = uuidv4();

    // Insert Users
    await queryInterface.bulkInsert('User', [
      {
        id: sellerUser1Id,
        email: 'seller1@marketplace.com',
        password: hashedPassword,
        role: 'seller',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: sellerUser2Id,
        email: 'seller2@marketplace.com',
        password: hashedPassword,
        role: 'seller',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: customerUser1Id,
        email: 'customer1@marketplace.com',
        password: hashedPassword,
        role: 'customer',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: customerUser2Id,
        email: 'customer2@marketplace.com',
        password: hashedPassword,
        role: 'customer',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: salesmanUser1Id,
        email: 'salesman1@marketplace.com',
        password: hashedPassword,
        role: 'salesman',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: deliveryUser1Id,
        email: 'delivery1@marketplace.com',
        password: hashedPassword,
        role: 'delivery_person',
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Sellers
    await queryInterface.bulkInsert('Seller', [
      {
        id: seller1Id,
        userId: sellerUser1Id,
        businessName: 'Fresh Mart Store',
        contactNumber: '+919876543210',
        address: '123 Market Street, Commercial Area',
        city: 'Mumbai',
        pincode: '400001',
        rating: 4.5,
        isVerified: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: seller2Id,
        userId: sellerUser2Id,
        businessName: 'Tech Electronics Hub',
        contactNumber: '+919876543211',
        address: '456 Tech Park, IT Sector',
        city: 'Bangalore',
        pincode: '560001',
        rating: 4.2,
        isVerified: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Customers
    await queryInterface.bulkInsert('Customer', [
      {
        id: customer1Id,
        userId: customerUser1Id,
        name: 'John Doe',
        contactNumber: '+919876543220',
        address: '789 Residential Colony, Sector 5',
        city: 'Mumbai',
        area: 'Andheri',
        pincode: '400053',
        createdAt: now,
        updatedAt: now
      },
      {
        id: customer2Id,
        userId: customerUser2Id,
        name: 'Jane Smith',
        contactNumber: '+919876543221',
        address: '321 Green Apartments, Block B',
        city: 'Bangalore',
        area: 'Koramangala',
        pincode: '560034',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Salesman
    await queryInterface.bulkInsert('Salesman', [
      {
        id: salesman1Id,
        userId: salesmanUser1Id,
        name: 'Rajesh Kumar',
        contactNumber: '+919876543230',
        employeeCode: 'SM001',
        territory: 'North Mumbai',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Delivery Person
    await queryInterface.bulkInsert('DeliveryPerson', [
      {
        id: delivery1Id,
        userId: deliveryUser1Id,
        name: 'Amit Sharma',
        contactNumber: '+919876543240',
        vehicleType: 'Bike',
        vehicleNumber: 'MH02AB1234',
        isAvailable: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Products
    const product1Id = uuidv4();
    const product2Id = uuidv4();
    const product3Id = uuidv4();
    const product4Id = uuidv4();

    await queryInterface.bulkInsert('Product', [
      {
        id: product1Id,
        sellerId: seller1Id,
        name: 'Fresh Apples',
        description: 'Premium quality fresh apples - 1kg',
        price: 150.00,
        stock: 100,
        category: 'Fruits',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: product2Id,
        sellerId: seller1Id,
        name: 'Organic Rice',
        description: 'Premium basmati rice - 5kg',
        price: 450.00,
        stock: 50,
        category: 'Groceries',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: product3Id,
        sellerId: seller2Id,
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with USB receiver',
        price: 599.00,
        stock: 75,
        category: 'Electronics',
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: product4Id,
        sellerId: seller2Id,
        name: 'USB Type-C Cable',
        description: 'Fast charging USB Type-C cable - 1.5m',
        price: 299.00,
        stock: 200,
        category: 'Accessories',
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Orders
    const order1Id = uuidv4();
    const order2Id = uuidv4();

    await queryInterface.bulkInsert('Order', [
      {
        id: order1Id,
        orderNumber: `ORD-${Date.now()}-001`,
        customerId: customer1Id,
        sellerId: seller1Id,
        deliveryPersonId: delivery1Id,
        totalAmount: 600.00,
        status: 'dispatched',
        deliveryAddress: '789 Residential Colony, Sector 5, Andheri, Mumbai - 400053',
        orderDate: now,
        deliveryDate: null,
        createdAt: now,
        updatedAt: now
      },
      {
        id: order2Id,
        orderNumber: `ORD-${Date.now()}-002`,
        customerId: customer2Id,
        sellerId: seller2Id,
        deliveryPersonId: null,
        totalAmount: 898.00,
        status: 'pending',
        deliveryAddress: '321 Green Apartments, Block B, Koramangala, Bangalore - 560034',
        orderDate: now,
        deliveryDate: null,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Order Items
    await queryInterface.bulkInsert('OrderItem', [
      {
        id: uuidv4(),
        orderId: order1Id,
        productId: product1Id,
        quantity: 2,
        price: 150.00,
        status: 'accepted',
        createdAt: now,
        updatedAt: now
      },
      {
        id: uuidv4(),
        orderId: order1Id,
        productId: product2Id,
        quantity: 1,
        price: 450.00,
        status: 'accepted',
        createdAt: now,
        updatedAt: now
      },
      {
        id: uuidv4(),
        orderId: order2Id,
        productId: product3Id,
        quantity: 1,
        price: 599.00,
        status: 'pending',
        createdAt: now,
        updatedAt: now
      },
      {
        id: uuidv4(),
        orderId: order2Id,
        productId: product4Id,
        quantity: 1,
        price: 299.00,
        status: 'pending',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Routes
    const route1Id = uuidv4();

    await queryInterface.bulkInsert('Route', [
      {
        id: route1Id,
        name: 'North Mumbai Route',
        description: 'Covers all stores in North Mumbai region',
        city: 'Mumbai',
        area: 'North Mumbai',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Stores
    const store1Id = uuidv4();
    const store2Id = uuidv4();

    await queryInterface.bulkInsert('Store', [
      {
        id: store1Id,
        routeId: route1Id,
        name: 'Raj General Store',
        ownerName: 'Rajesh Patel',
        contactNumber: '+919876543250',
        address: '100 Main Road, Andheri',
        city: 'Mumbai',
        pincode: '400053',
        createdAt: now,
        updatedAt: now
      },
      {
        id: store2Id,
        routeId: route1Id,
        name: 'Kumar Provisions',
        ownerName: 'Kumar Singh',
        contactNumber: '+919876543251',
        address: '200 Market Street, Borivali',
        city: 'Mumbai',
        pincode: '400092',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Attendance
    await queryInterface.bulkInsert('Attendance', [
      {
        id: uuidv4(),
        salesmanId: salesman1Id,
        date: new Date().toISOString().split('T')[0],
        checkInTime: new Date(now.getTime() - 8 * 60 * 60 * 1000), // 8 hours ago
        checkOutTime: null,
        remarks: 'Starting route coverage',
        createdAt: now,
        updatedAt: now
      }
    ]);

    // Insert Sales Orders
    await queryInterface.bulkInsert('SalesOrder', [
      {
        id: uuidv4(),
        orderNumber: `SO-${Date.now()}-001`,
        salesmanId: salesman1Id,
        storeId: store1Id,
        totalAmount: 5000.00,
        status: 'confirmed',
        orderDate: now,
        remarks: 'Monthly stock order',
        createdAt: now,
        updatedAt: now
      }
    ]);

    console.log('✓ Seed data inserted successfully');
    console.log('\n📧 Login Credentials:');
    console.log('Seller 1: seller1@marketplace.com / password123');
    console.log('Seller 2: seller2@marketplace.com / password123');
    console.log('Customer 1: customer1@marketplace.com / password123');
    console.log('Customer 2: customer2@marketplace.com / password123');
    console.log('Salesman: salesman1@marketplace.com / password123');
    console.log('Delivery: delivery1@marketplace.com / password123');
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('ProofOfDelivery', null, {});
    await queryInterface.bulkDelete('Complaint', null, {});
    await queryInterface.bulkDelete('SalesOrder', null, {});
    await queryInterface.bulkDelete('Attendance', null, {});
    await queryInterface.bulkDelete('Store', null, {});
    await queryInterface.bulkDelete('Route', null, {});
    await queryInterface.bulkDelete('OrderItem', null, {});
    await queryInterface.bulkDelete('Order', null, {});
    await queryInterface.bulkDelete('Product', null, {});
    await queryInterface.bulkDelete('DeliveryPerson', null, {});
    await queryInterface.bulkDelete('Salesman', null, {});
    await queryInterface.bulkDelete('Customer', null, {});
    await queryInterface.bulkDelete('Seller', null, {});
    await queryInterface.bulkDelete('User', null, {});
  }
};