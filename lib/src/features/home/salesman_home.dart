import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/auth_provider.dart';

/// Salesman home screen
class SalesmanHome extends ConsumerWidget {
  const SalesmanHome({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authStateProvider);
    final user = authState.user;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Salesman Dashboard'),
        actions: [
          PopupMenuButton<dynamic>(
            icon: const Icon(Icons.account_circle),
            itemBuilder: (context) => <PopupMenuEntry<dynamic>>[
              PopupMenuItem<dynamic>(
                child: Text('Profile: ${user?.email ?? ""}'),
              ),
              const PopupMenuItem<dynamic>(
                child: Text('Routes'),
              ),
              const PopupMenuItem<dynamic>(
                child: Text('Performance'),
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
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Assigned Routes',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 16),
                  // TODO: Load and display assigned routes
                  const Center(
                    child: Text('No routes assigned'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Quick Actions',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      ElevatedButton.icon(
                        onPressed: () {
                          // TODO: Mark attendance
                        },
                        icon: const Icon(Icons.check_circle),
                        label: const Text('Mark Attendance'),
                      ),
                      ElevatedButton.icon(
                        onPressed: () {
                          // TODO: Create sales order
                        },
                        icon: const Icon(Icons.add_shopping_cart),
                        label: const Text('New Order'),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
