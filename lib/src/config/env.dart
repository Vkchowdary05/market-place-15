/// Environment configuration for the marketplace app
///
/// TODO: Create a .env file or use flutter_dotenv package to load these values
/// For now, update these values directly or use build-time configuration
class Env {
  // Backend API base URL
  // TODO: Update this to your backend URL (e.g., 'http://localhost:3000/api' or production URL)
  static const String baseUrl = 'http://localhost:3000/api';

  // Payment Provider Configuration
  /// Set to true to use real Stripe/Razorpay SDKs
  /// Set to false to use mock payment provider (default for development)
  static const bool useRealProvider = false;

  // Stripe Configuration
  /// TODO: Replace with your Stripe publishable key from Stripe Dashboard
  /// Get it from: https://dashboard.stripe.com/apikeys
  static const String stripePublishableKey =
      'pk_test_YOUR_STRIPE_PUBLISHABLE_KEY_HERE';

  // Razorpay Configuration
  /// TODO: Replace with your Razorpay key from Razorpay Dashboard
  /// Get it from: https://dashboard.razorpay.com/app/keys
  static const String razorpayKey = 'YOUR_RAZORPAY_KEY_HERE';

  // API Endpoints
  static const String loginEndpoint = '/auth/login';
  static const String registerEndpoint = '/auth/register';
  static const String refreshEndpoint =
      '/auth/refresh'; // TODO: Verify this endpoint exists in backend
  static const String createPaymentIntentEndpoint = '/payments/create-intent';
  static const String confirmPaymentEndpoint = '/payments/confirm';
  static const String listPaymentMethodsEndpoint = '/payments/methods';
}
