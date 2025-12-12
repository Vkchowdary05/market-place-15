import 'package:flutter/material.dart';

/// Product editor screen for sellers
class ProductEditor extends StatelessWidget {
  final String? productId; // null for new product

  const ProductEditor({super.key, this.productId});

  @override
  Widget build(BuildContext context) {
    // TODO: Implement product create/edit form
    return Scaffold(
      appBar: AppBar(
        title: Text(productId == null ? 'Add Product' : 'Edit Product'),
      ),
      body: const Center(
        child: Text('Product editor - TODO: Implement'),
      ),
    );
  }
}
