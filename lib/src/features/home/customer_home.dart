import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/auth_provider.dart';
import '../../features/products/product_list.dart';

/// Customer home screen with navigation
class CustomerHome extends ConsumerWidget {
  const CustomerHome({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authStateProvider);
    final user = authState.user;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Marketplace'),
        actions: [
          IconButton(
            icon: const Icon(Icons.shopping_cart_outlined),
            onPressed: () {
              // TODO: Navigate to cart
            },
            tooltip: 'Cart',
          ),
          PopupMenuButton<dynamic>(
            icon: const Icon(Icons.account_circle),
            itemBuilder: (context) => <PopupMenuEntry<dynamic>>[
              PopupMenuItem<dynamic>(
                child: Text('Profile: ${user?.email ?? ""}'),
              ),
              const PopupMenuItem<dynamic>(
                child: Text('Orders'),
              ),
              const PopupMenuItem<dynamic>(
                child: Text('Settings'),
              ),
              const PopupMenuDivider(),
              PopupMenuItem<dynamic>(
                child: const Text('Logout'),
                onTap: () async {
                  await ref.read(authStateProvider.notifier).logout();
                  if (context.mounted) {
                    context.go('/login');
                  }
                },
              ),
            ],
          ),
        ],
      ),
      body: const ProductList(),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          // TODO: Navigate to search sellers
        },
        tooltip: 'Search Sellers',
        child: const Icon(Icons.search),
      ),
    );
  }
}
