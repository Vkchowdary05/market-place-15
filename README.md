# Marketplace Flutter Frontend

Complete Flutter frontend application for the Node.js + MySQL marketplace backend, featuring role-based authentication, product management, cart/checkout, and payment integration.

## Features

- ✅ **Role-Based Authentication** (Customer, Seller, Delivery Person, Salesman)
- ✅ **JWT Token Management** with automatic refresh
- ✅ **Responsive UI** for mobile, tablet, desktop, and web
- ✅ **Payment Integration** (Razorpay + Stripe with mock fallback)
- ✅ **State Management** using Riverpod
- ✅ **Routing** with GoRouter and role-based guards
- ✅ **Secure Storage** for tokens

## Prerequisites

- Flutter SDK >=3.0.0
- Dart SDK >=3.0.0
- Backend server running (default: `http://localhost:3000`)

## Setup

### 1. Install Dependencies

```bash
flutter pub get
```

### 2. Configure Environment

Edit `lib/src/config/env.dart` and update:

```dart
static const String baseUrl = 'http://localhost:3000/api'; // Your backend URL
static const bool useRealProvider = false; // Set to true for real payments
```

### 3. Payment Provider Configuration (Optional)

To enable real payment providers:

#### For Stripe:
1. Get your publishable key from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Update `stripePublishableKey` in `lib/src/config/env.dart`
3. Set `useRealProvider = true`

#### For Razorpay:
1. Get your key from [Razorpay Dashboard](https://dashboard.razorpay.com/app/keys)
2. Update `razorpayKey` in `lib/src/config/env.dart`
3. Set `useRealProvider = true`

**Note:** The app uses a mock payment provider by default for development/testing. Real SDK integration requires additional implementation in `lib/src/services/payment_service.dart` (see TODOs).

## Running the App

### Development

```bash
flutter run
```

### Web

```bash
flutter run -d chrome
```

### Desktop

```bash
flutter run -d windows  # or macos, linux
```

## Testing

### Unit Tests

```bash
flutter test
```

### Integration Tests

```bash
flutter test integration_test
```

**Note:** Some tests may require mock setup. See `test/auth_provider_test.dart` for examples.

## Project Structure

```
lib/
├── main.dart                 # App entry point
├── src/
│   ├── app.dart             # Router and app configuration
│   ├── config/
│   │   └── env.dart         # Environment configuration
│   ├── services/
│   │   ├── api_service.dart      # HTTP client with JWT interceptor
│   │   ├── payment_service.dart  # Payment processing (Razorpay/Stripe)
│   │   └── storage_service.dart  # Secure storage wrapper
│   ├── features/
│   │   ├── auth/            # Authentication (login, register, provider)
│   │   ├── home/            # Role-based home screens
│   │   ├── products/        # Product listing and details
│   │   ├── cart/            # Shopping cart state management
│   │   ├── checkout/        # Checkout flow
│   │   ├── payments/        # Payment UI widgets
│   │   ├── seller/          # Seller-specific features
│   │   └── delivery/        # Delivery person features
│   └── shared/
│       ├── theme/           # App theme configuration
│       └── widgets/         # Reusable widgets
test/
└── auth_provider_test.dart  # Unit tests
test_driver/
└── integration_test.dart    # Integration tests
```

## API Integration

The app expects the backend to follow this response format:

```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

### Authentication

- **Login:** `POST /api/auth/login`
  - Request: `{ "email": "...", "password": "..." }`
  - Response: `{ "success": true, "data": { "token": "...", "user": {...}, "profile": {...} } }`

- **Register:** `POST /api/auth/register`
  - Request: `{ "email": "...", "password": "...", "role": "customer|seller|delivery_person|salesman", ... }`

- **Refresh Token:** `POST /api/auth/refresh` (TODO: Verify endpoint exists)
  - Request: `{ "refreshToken": "..." }`
  - Response: `{ "success": true, "data": { "token": "...", "refreshToken": "..." } }`

### Payments

- **Create Intent:** `POST /api/payments/create-intent`
  - Request: `{ "orderId": "...", "amount": 100.0, "currency": "INR" }`
  - Response: `{ "success": true, "data": { "intentId": "...", "clientSecret": "...", "provider": "razorpay|stripe", "key": "..." } }`

- **Confirm Payment:** `POST /api/payments/confirm`
  - Request: `{ "orderId": "...", "transactionId": "...", "provider": "..." }`

## TODOs and Known Issues

1. **Payment SDK Integration:** Real Stripe/Razorpay SDK calls need to be implemented in `payment_service.dart` when `USE_REAL_PROVIDER=true`
2. **Refresh Token Endpoint:** Verify if `/api/auth/refresh` exists in backend; adapt if different
3. **Product List API:** Implement product fetching in `product_list.dart`
4. **Cart Persistence:** Consider saving cart to local storage
5. **Error Handling:** Enhance error messages and retry logic
6. **Offline Support:** Add offline capability with local caching

## Development Notes

- The app uses `flutter_secure_storage` for token storage (encrypted on Android/iOS)
- JWT tokens are automatically attached to all API requests via Dio interceptor
- On 401 errors, the app attempts to refresh the token and retry the request
- Role-based routing guards prevent unauthorized access to role-specific screens
- Mock payment provider simulates payment processing for development (90% success rate)

## Building for Production

### Android

```bash
flutter build apk --release
# or
flutter build appbundle --release
```

### iOS

```bash
flutter build ios --release
```

### Web

```bash
flutter build web --release
```

## License

This project is part of the marketplace application.
