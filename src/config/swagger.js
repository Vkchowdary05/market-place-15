const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Marketplace Backend API',
      version: '1.0.0',
      description: 'A multi-role marketplace backend system with Node.js, Express, MySQL, and Sequelize ORM',
      contact: {
        name: 'API Support',
        email: 'support@marketplace.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      },
      {
        url: 'https://api.marketplace.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            email: { type: 'string', format: 'email' },
            role: { 
              type: 'string', 
              enum: ['seller', 'customer', 'salesman', 'delivery_person'] 
            },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Seller: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            businessName: { type: 'string' },
            contactNumber: { type: 'string' },
            address: { type: 'string' },
            city: { type: 'string' },
            pincode: { type: 'string' },
            rating: { type: 'number', format: 'float' },
            isVerified: { type: 'boolean' }
          }
        },
        Customer: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            contactNumber: { type: 'string' },
            address: { type: 'string' },
            city: { type: 'string' },
            area: { type: 'string' },
            pincode: { type: 'string' }
          }
        },
        Product: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            sellerId: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number', format: 'float' },
            stock: { type: 'integer' },
            category: { type: 'string' },
            isActive: { type: 'boolean' }
          }
        },
        Order: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            orderNumber: { type: 'string' },
            customerId: { type: 'string', format: 'uuid' },
            sellerId: { type: 'string', format: 'uuid' },
            deliveryPersonId: { type: 'string', format: 'uuid', nullable: true },
            totalAmount: { type: 'number', format: 'float' },
            status: { 
              type: 'string', 
              enum: [
                'pending', 'accepted', 'rejected', 'partially_accepted', 
                'packed', 'dispatched', 'out_for_delivery', 'delivered', 'returned'
              ]
            },
            deliveryAddress: { type: 'string' },
            orderDate: { type: 'string', format: 'date-time' },
            deliveryDate: { type: 'string', format: 'date-time', nullable: true }
          }
        },
        Complaint: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            orderId: { type: 'string', format: 'uuid' },
            customerId: { type: 'string', format: 'uuid' },
            category: { 
              type: 'string', 
              enum: ['damaged', 'late', 'wrong_item', 'others'] 
            },
            description: { type: 'string' },
            imageUrl: { type: 'string', nullable: true },
            status: { 
              type: 'string', 
              enum: ['open', 'in_progress', 'resolved', 'closed'] 
            },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string' },
            data: { type: 'object' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
            errors: { type: 'array', items: { type: 'object' } }
          }
        }
      }
    },
    tags: [
      {
        name: 'Auth',
        description: 'Authentication and authorization endpoints'
      },
      {
        name: 'Seller',
        description: 'Seller management endpoints'
      },
      {
        name: 'DeliveryPerson',
        description: 'Delivery person endpoints'
      },
      {
        name: 'Salesman',
        description: 'Salesman endpoints'
      },
      {
        name: 'Customer',
        description: 'Customer endpoints'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
