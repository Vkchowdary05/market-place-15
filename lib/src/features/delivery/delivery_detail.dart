import 'package:flutter/material.dart';

/// Delivery detail screen for delivery persons
class DeliveryDetail extends StatelessWidget {
  final String orderId;

  const DeliveryDetail({super.key, required this.orderId});

  @override
  Widget build(BuildContext context) {
    // TODO: Implement delivery detail view with status updates and proof upload
    return Scaffold(
      appBar: AppBar(
        title: const Text('Delivery Details'),
      ),
      body: const Center(
        child: Text('Delivery detail - TODO: Implement'),
      ),
    );
  }
}
