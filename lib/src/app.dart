import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'features/auth/auth_provider.dart';
import 'features/auth/login_screen.dart';
import 'features/auth/register_screen.dart';
import 'features/home/customer_home.dart';
import 'features/home/seller_home.dart';
import 'features/home/delivery_home.dart';
import 'features/home/salesman_home.dart';
import 'shared/theme/app_theme.dart';

/// Main app widget with routing and role-based navigation
class MarketplaceApp extends ConsumerWidget {
  const MarketplaceApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(routerProvider);

    return MaterialApp.router(
      title: 'Marketplace',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      routerConfig: router,
    );
  }
}

/// Router configuration with role-based guards
final routerProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authStateProvider);

  return GoRouter(
    initialLocation: '/login',
    redirect: (context, state) {
      final isLoggedIn = authState.isAuthenticated;
      final isLoggingIn = state.matchedLocation == '/login' ||
          state.matchedLocation == '/register';

      // Redirect to login if not authenticated (except login/register pages)
      if (!isLoggedIn && !isLoggingIn) {
        return '/login';
      }

      // Redirect authenticated users away from login/register
      if (isLoggedIn && isLoggingIn) {
        return _getHomeRouteForRole(authState.user?.role);
      }

      // Role-based route protection
      if (isLoggedIn && authState.user != null) {
        final role = authState.user!.role;
        final location = state.matchedLocation;

        // Check if route requires specific role
        if (location.startsWith('/customer') && role != 'customer') {
          return _getHomeRouteForRole(role);
        }
        if (location.startsWith('/seller') && role != 'seller') {
          return _getHomeRouteForRole(role);
        }
        if (location.startsWith('/delivery') && role != 'delivery_person') {
          return _getHomeRouteForRole(role);
        }
        if (location.startsWith('/salesman') && role != 'salesman') {
          return _getHomeRouteForRole(role);
        }
      }

      return null;
    },
    routes: [
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/customer',
        builder: (context, state) => const CustomerHome(),
      ),
      GoRoute(
        path: '/seller',
        builder: (context, state) => const SellerHome(),
      ),
      GoRoute(
        path: '/delivery',
        builder: (context, state) => const DeliveryHome(),
      ),
      GoRoute(
        path: '/salesman',
        builder: (context, state) => const SalesmanHome(),
      ),
    ],
  );
});

String _getHomeRouteForRole(String? role) {
  switch (role) {
    case 'customer':
      return '/customer';
    case 'seller':
      return '/seller';
    case 'delivery_person':
      return '/delivery';
    case 'salesman':
      return '/salesman';
    default:
      return '/login';
  }
}
