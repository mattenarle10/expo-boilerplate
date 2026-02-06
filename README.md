# Expo AWS Boilerplate

A React Native Expo boilerplate with AWS Cognito integration.

## Setup
```bash
bun install
```

## Structure
- `app/` - Expo Router pages
  - `(auth)/` - Authentication screens
  - `(tabs)/` - Main tab navigation
- `components/` - Reusable UI components
  - `booking/` - Booking-specific components
  - `ui/` - Base UI components
- `context/` - React context providers
- `hooks/` - Custom React hooks
- `lib/` - Utilities and API clients
  - `api/` - API endpoints
  - `utils/` - Helper functions
- `schemas/` - Zod validation schemas
