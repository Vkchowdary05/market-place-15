import 'package:flutter/material.dart';

/// Product detail screen
class ProductDetail extends StatelessWidget {
  final String productId;

  const ProductDetail({super.key, required this.productId});

  @override
  Widget build(BuildContext context) {
    // TODO: Load product details from API using productId
    return Scaffold(
      appBar: AppBar(
        title: const Text('Product Details'),
      ),
      body: const Center(
        child: Text('Product detail screen - TODO: Implement'),
      ),
    );
  }
}
