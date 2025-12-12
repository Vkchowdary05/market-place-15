import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:equatable/equatable.dart';
import '../../config/env.dart';
import '../../services/api_service.dart';
import '../../services/storage_service.dart';

/// User model
class User extends Equatable {
  final String id;
  final String email;
  final String role;
  final Map<String, dynamic>? profile;

  const User({
    required this.id,
    required this.email,
    required this.role,
    this.profile,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] ?? '',
      email: json['email'] ?? '',
      role: json['role'] ?? '',
      profile: json['profile'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'role': role,
      'profile': profile,
    };
  }

  @override
  List<Object?> get props => [id, email, role];
}

/// Auth state
class AuthState extends Equatable {
  final User? user;
  final bool isLoading;
  final String? error;
  final bool isAuthenticated;

  const AuthState({
    this.user,
    this.isLoading = false,
    this.error,
    this.isAuthenticated = false,
  });

  AuthState copyWith({
    User? user,
    bool? isLoading,
    String? error,
    bool? isAuthenticated,
  }) {
    return AuthState(
      user: user ?? this.user,
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
      isAuthenticated: isAuthenticated ?? this.isAuthenticated,
    );
  }

  @override
  List<Object?> get props => [user, isLoading, error, isAuthenticated];
}

/// Auth provider (Riverpod)
class AuthNotifier extends StateNotifier<AuthState> {
  final ApiService _apiService;

  AuthNotifier(this._apiService) : super(const AuthState()) {
    _loadStoredAuth();
  }

  /// Load stored authentication from secure storage
  Future<void> _loadStoredAuth() async {
    try {
      final userDataStr = await StorageService.getUserData();
      final token = await StorageService.getAccessToken();

      if (userDataStr != null && token != null) {
        final userData = json.decode(userDataStr);
        final user = User.fromJson(userData);
        state = state.copyWith(
          user: user,
          isAuthenticated: true,
        );
      }
    } catch (e) {
      // Clear invalid data
      await StorageService.clearAll();
    }
  }

  /// Login
  Future<void> login(String email, String password) async {
    state = state.copyWith(isLoading: true, error: null);

    try {
      final response = await _apiService.post(
        Env.loginEndpoint,
        data: {
          'email': email,
          'password': password,
        },
      );

      if (response.data['success'] == true) {
        final data = response.data['data'];

        // Backend returns 'token' and 'refreshToken'
        final token = data['token'];
        final refreshToken = data['refreshToken'] ??
            token; // Fallback to token if refreshToken not provided
        final userData = data['user'];
        final profile = data['profile'];

        if (token != null && userData != null) {
          // Save tokens
          await StorageService.saveAccessToken(token);
          await StorageService.saveRefreshToken(refreshToken);

          // Create user object
          final user = User(
            id: userData['id'] ?? '',
            email: userData['email'] ?? '',
            role: userData['role'] ?? '',
            profile: profile,
          );

          // Save user data
          await StorageService.saveUserData(json.encode(user.toJson()));

          state = state.copyWith(
            user: user,
            isAuthenticated: true,
            isLoading: false,
          );
        } else {
          throw Exception('Invalid response format');
        }
      } else {
        throw Exception(response.data['message'] ?? 'Login failed');
      }
    } catch (e) {
      state = state.copyWith(
        isLoading: false,
        error: e.toString().replaceAll('Exception: ', ''),
      );
      rethrow;
    }
  }

  /// Register
  Future<void> register({
    required String email,
    required String password,
    required String role,
    Map<String, dynamic>? roleData,
  }) async {
    state = state.copyWith(isLoading: true, error: null);

    try {
      final response = await _apiService.post(
        Env.registerEndpoint,
        data: {
          'email': email,
          'password': password,
          'role': role,
          ...?roleData,
        },
      );

      if (response.data['success'] == true) {
        final data = response.data['data'];
        final token = data['token'];
        final userData = data['user'];
        final profile = data['profile'];

        if (token != null && userData != null) {
          final refreshToken = data['refreshToken'] ?? token;
          await StorageService.saveAccessToken(token);
          await StorageService.saveRefreshToken(refreshToken);

          final user = User(
            id: userData['id'] ?? '',
            email: userData['email'] ?? '',
            role: userData['role'] ?? '',
            profile: profile,
          );

          await StorageService.saveUserData(json.encode(user.toJson()));

          state = state.copyWith(
            user: user,
            isAuthenticated: true,
            isLoading: false,
          );
        } else {
          throw Exception('Invalid response format');
        }
      } else {
        throw Exception(response.data['message'] ?? 'Registration failed');
      }
    } catch (e) {
      state = state.copyWith(
        isLoading: false,
        error: e.toString().replaceAll('Exception: ', ''),
      );
      rethrow;
    }
  }

  /// Logout
  Future<void> logout() async {
    await StorageService.clearAll();
    state = const AuthState();
  }
}

/// Auth state provider
final authStateProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  final apiService = ref.watch(apiServiceProvider);
  return AuthNotifier(apiService);
});
