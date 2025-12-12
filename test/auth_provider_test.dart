import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:market_place_15/src/features/auth/auth_provider.dart';
import 'package:market_place_15/src/services/api_service.dart';
import 'package:dio/dio.dart';
import 'package:mockito/mockito.dart';

// Generate mocks: run `dart run build_runner build`
// For now, using manual mocks
class MockApiService extends Mock implements ApiService {}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  group('AuthProvider', () {
    late MockApiService mockApiService;
    late ProviderContainer container;

    setUp(() {
      // Mock platform channels for secure storage
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
          .setMockMethodCallHandler(
        const MethodChannel('plugins.it_nomes.flutter_secure_storage'),
        (MethodCall methodCall) async {
          if (methodCall.method == 'read' ||
              methodCall.method == 'delete' ||
              methodCall.method == 'write') {
            return null; // No stored data for tests
          }
          return null;
        },
      );

      mockApiService = MockApiService();
      container = ProviderContainer(
        overrides: [
          apiServiceProvider.overrideWithValue(mockApiService),
        ],
      );
    });

    tearDown(() {
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
          .setMockMethodCallHandler(
        const MethodChannel('plugins.it_nomes.flutter_secure_storage'),
        null,
      );
      container.dispose();
    });

    test('initial state is unauthenticated', () async {
      // Wait for async initialization to complete
      await Future.delayed(const Duration(milliseconds: 100));
      final authState = container.read(authStateProvider);
      expect(authState.isAuthenticated, false);
      expect(authState.user, isNull);
      expect(authState.isLoading, false);
    });

    test('login success updates state', () async {
      // Wait for async initialization
      await Future.delayed(const Duration(milliseconds: 100));

      // Mock successful login response
      when(mockApiService.post(
        '/auth/login',
        data: anyNamed('data'),
      )).thenAnswer((invocation) async => Response(
            requestOptions: RequestOptions(path: ''),
            statusCode: 200,
            data: {
              'success': true,
              'data': {
                'token': 'test_access_token',
                'refreshToken': 'test_refresh_token',
                'user': {
                  'id': 'user123',
                  'email': 'test@example.com',
                  'role': 'customer',
                },
                'profile': null,
              },
            },
          ));

      final notifier = container.read(authStateProvider.notifier);

      await notifier.login('test@example.com', 'password123');

      final authState = container.read(authStateProvider);
      expect(authState.isAuthenticated, true);
      expect(authState.user?.email, 'test@example.com');
      expect(authState.user?.role, 'customer');
      expect(authState.isLoading, false);
    });

    test('login failure sets error', () async {
      // Wait for async initialization
      await Future.delayed(const Duration(milliseconds: 100));

      when(mockApiService.post(
        '/auth/login',
        data: anyNamed('data'),
      )).thenThrow(DioException(
        requestOptions: RequestOptions(path: ''),
        response: Response(
          requestOptions: RequestOptions(path: ''),
          statusCode: 401,
          data: {'success': false, 'message': 'Invalid credentials'},
        ),
      ));

      final notifier = container.read(authStateProvider.notifier);

      try {
        await notifier.login('test@example.com', 'wrongpassword');
      } catch (e) {
        // Expected to throw
      }

      final authState = container.read(authStateProvider);
      expect(authState.isAuthenticated, false);
      expect(authState.error, isNotNull);
    });

    test('logout clears state', () async {
      // Wait for async initialization
      await Future.delayed(const Duration(milliseconds: 100));

      // First login
      when(mockApiService.post(
        '/auth/login',
        data: anyNamed('data'),
      )).thenAnswer((invocation) async => Response(
            requestOptions: RequestOptions(path: ''),
            statusCode: 200,
            data: {
              'success': true,
              'data': {
                'token': 'test_token',
                'refreshToken': 'test_refresh_token',
                'user': {
                  'id': 'user123',
                  'email': 'test@example.com',
                  'role': 'customer',
                },
                'profile': null,
              },
            },
          ));

      final notifier = container.read(authStateProvider.notifier);
      await notifier.login('test@example.com', 'password123');

      // Then logout
      await notifier.logout();

      final authState = container.read(authStateProvider);
      expect(authState.isAuthenticated, false);
      expect(authState.user, isNull);
    });
  });
}
