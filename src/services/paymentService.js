const { Order } = require('../models');
const { v4: uuidv4 } = require('uuid');

// Mock payment provider keys - in production, these should come from environment variables
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY';
const STRIPE_PUBLISHABLE_KEY = process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_KEY';

const createIntent = async ({ orderId, amount, currency, userId }) => {
  // Verify order exists and belongs to user
  const order = await Order.findOne({
    where: { id: orderId, customerId: userId }
  });

  if (!order) {
    throw new Error('Order not found');
  }

  if (order.status !== 'pending') {
    throw new Error('Order is not in pending status');
  }

  // Generate intent ID
  const intentId = uuidv4();

  // Determine provider (default to razorpay for INR, stripe for others)
  const provider = currency === 'INR' ? 'razorpay' : 'stripe';

  // Generate client secret for Stripe or order ID for Razorpay
  const clientSecret = provider === 'stripe' ? `pi_${intentId}_secret_${uuidv4()}` : null;

  // Return payment intent details
  return {
    intentId,
    clientSecret,
    provider,
    key: provider === 'razorpay' ? RAZORPAY_KEY_ID : STRIPE_PUBLISHABLE_KEY,
    amount,
    currency
  };
};

const confirmPayment = async ({ orderId, transactionId, provider, userId }) => {
  // Verify order exists and belongs to user
  const order = await Order.findOne({
    where: { id: orderId, customerId: userId }
  });

  if (!order) {
    throw new Error('Order not found');
  }

  // Update order with payment confirmation
  // Note: Order model doesn't have payment fields yet - this would require a migration
  // For now, we'll just verify the order exists
  // TODO: Add payment fields to Order model via migration:
  // - paymentStatus (ENUM: 'pending', 'paid', 'failed', 'refunded')
  // - paymentProvider (STRING)
  // - paymentTransactionId (STRING)
  // - paidAt (DATE)

  // In production, you would verify the transaction with the payment provider
  // For now, we'll just return success

  return {
    orderId,
    transactionId,
    provider,
    status: 'confirmed'
  };
};

const getPaymentMethods = async () => {
  // Return available payment methods
  // In production, this could be configurable via database
  return [
    {
      id: 'razorpay',
      name: 'Razorpay',
      enabled: true,
      supportedCurrencies: [ 'INR' ]
    },
    {
      id: 'stripe',
      name: 'Stripe',
      enabled: true,
      supportedCurrencies: [ 'USD', 'EUR', 'GBP', 'INR' ]
    }
  ];
};

module.exports = {
  createIntent,
  confirmPayment,
  getPaymentMethods
};
