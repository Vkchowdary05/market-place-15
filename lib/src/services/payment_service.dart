import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../config/env.dart';
import 'api_service.dart';

/// Payment service with support for Razorpay and Stripe (with mock fallback)
class PaymentService {
  final ApiService _apiService;

  PaymentService(this._apiService);

  /// Create payment intent on backend
  /// Returns payment details needed for provider SDK
  Future<PaymentIntentResult> createPaymentIntent({
    required String orderId,
    required double amount,
    String? currency,
  }) async {
    try {
      final response = await _apiService.post(
        Env.createPaymentIntentEndpoint,
        data: {
          'orderId': orderId,
          'amount': amount,
          'currency': currency ?? 'INR',
        },
      );

      if (response.data['success'] == true) {
        final data = response.data['data'];
        return PaymentIntentResult(
          intentId: data['intentId'] ?? data['orderId'],
          clientSecret: data['clientSecret'],
          provider: data['provider'] ?? 'razorpay',
          key: data['key'], // For Razorpay
        );
      }
      throw Exception(
          response.data['message'] ?? 'Failed to create payment intent');
    } catch (e) {
      rethrow;
    }
  }

  /// Process payment using provider SDK or mock
  Future<PaymentResult> processPayment({
    required PaymentIntentResult intent,
    Map<String, dynamic>? paymentData,
  }) async {
    if (Env.useRealProvider) {
      return await _processRealPayment(intent, paymentData);
    } else {
      return await _processMockPayment(intent);
    }
  }

  /// Process payment with real provider SDK
  Future<PaymentResult> _processRealPayment(
    PaymentIntentResult intent,
    Map<String, dynamic>? paymentData,
  ) async {
    // TODO: Implement real Stripe/Razorpay SDK integration
    // For Stripe: Use flutter_stripe package with clientSecret
    // For Razorpay: Use razorpay_flutter package with orderId and key
    // Example:
    // if (intent.provider == 'stripe') {
    //   await Stripe.instance.confirmPayment(
    //     paymentIntentClientSecret: intent.clientSecret!,
    //     data: PaymentMethodParams.card(...),
    //   );
    // } else if (intent.provider == 'razorpay') {
    //   await Razorpay().open({
    //     'key': intent.key ?? Env.razorpayKey,
    //     'amount': ...,
    //     'order_id': intent.intentId,
    //   });
    // }

    throw UnimplementedError(
        'Real payment provider not implemented. Set USE_REAL_PROVIDER=false or implement SDK integration.');
  }

  /// Mock payment processing for development/testing
  Future<PaymentResult> _processMockPayment(PaymentIntentResult intent) async {
    // Simulate network delay
    await Future.delayed(const Duration(seconds: 2));

    // Simulate 90% success rate for testing
    final success = DateTime.now().millisecond % 10 != 0;

    if (success) {
      return PaymentResult(
        success: true,
        transactionId: 'mock_${DateTime.now().millisecondsSinceEpoch}',
        message: 'Payment successful (mock)',
      );
    } else {
      return PaymentResult(
        success: false,
        message: 'Payment failed (mock)',
      );
    }
  }

  /// Confirm payment with backend after provider success
  Future<void> confirmPayment({
    required String orderId,
    required String transactionId,
    required String provider,
  }) async {
    try {
      await _apiService.post(
        Env.confirmPaymentEndpoint,
        data: {
          'orderId': orderId,
          'transactionId': transactionId,
          'provider': provider,
        },
      );
    } catch (e) {
      rethrow;
    }
  }

  /// Get available payment methods
  Future<List<PaymentMethod>> getPaymentMethods() async {
    try {
      final response = await _apiService.get(Env.listPaymentMethodsEndpoint);
      if (response.data['success'] == true) {
        final methods = response.data['data'] as List;
        return methods.map((m) => PaymentMethod.fromJson(m)).toList();
      }
      return [];
    } catch (e) {
      // If endpoint doesn't exist, return default methods
      return [
        PaymentMethod(id: 'razorpay', name: 'Razorpay', enabled: true),
        PaymentMethod(id: 'stripe', name: 'Stripe', enabled: true),
      ];
    }
  }
}

/// Payment intent result from backend
class PaymentIntentResult {
  final String intentId;
  final String? clientSecret; // For Stripe
  final String provider;
  final String? key; // For Razorpay

  PaymentIntentResult({
    required this.intentId,
    this.clientSecret,
    required this.provider,
    this.key,
  });
}

/// Payment processing result
class PaymentResult {
  final bool success;
  final String? transactionId;
  final String message;

  PaymentResult({
    required this.success,
    this.transactionId,
    required this.message,
  });
}

/// Available payment method
class PaymentMethod {
  final String id;
  final String name;
  final bool enabled;

  PaymentMethod({
    required this.id,
    required this.name,
    required this.enabled,
  });

  factory PaymentMethod.fromJson(Map<String, dynamic> json) {
    return PaymentMethod(
      id: json['id'] ?? '',
      name: json['name'] ?? '',
      enabled: json['enabled'] ?? true,
    );
  }
}

/// Provider for PaymentService
final paymentServiceProvider = Provider<PaymentService>((ref) {
  final apiService = ref.watch(apiServiceProvider);
  return PaymentService(apiService);
});
