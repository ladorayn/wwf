# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TPS3R is a React Native mobile application built with Expo Router for managing waste data collection and monitoring. The app is designed for admin users to track daily waste inputs, vehicle data, and generate reports.

## Tech Stack

- **Framework**: React Native 0.79.5 with Expo SDK ~53
- **Navigation**: Expo Router ~5.1.7 (file-based routing)
- **Styling**: NativeWind 4.1.21 (Tailwind CSS for React Native) + custom StyleSheet
- **UI Libraries**:
  - react-native-gesture-handler
  - react-native-reanimated
  - react-native-keyboard-controller
- **State Management**:
  - Zustand for client state (auth)
  - React Query (@tanstack/react-query) for server state
- **HTTP Client**: Axios with interceptors
- **Storage**: Expo SecureStore for secure token storage
- **Custom Fonts**: Poppins (Regular, Medium, SemiBold, Bold)

## Development Commands

### Running the App
```bash
npm start              # Start Expo development server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android emulator/device
npm run web           # Run web version
```

### Code Quality
```bash
npm run lint          # Run ESLint and Prettier checks
npm run format        # Auto-fix ESLint issues and format with Prettier
```

### Building
```bash
npm run prebuild      # Generate native directories for iOS/Android
```

## Architecture

### Routing Structure

The app uses Expo Router with file-based routing organized into route groups:

- **(auth)**: Authentication screens (login, register, forgot-password)
- **(base)**: Main tab navigation (index/dashboard, history, record, profile)
- **(record)**: Data entry screens (report, vehicle)
- **(user)**: User management (edit profile)
- **Root screens**: notification.tsx

The root layout ([app/_layout.tsx](app/_layout.tsx)) configures:
- Global providers: GestureHandlerRootView, SafeAreaProvider, KeyboardProvider
- Custom font loading
- Stack navigation with all route groups

The base layout ([app/(base)/_layout.tsx](app/(base)/_layout.tsx)) implements:
- Bottom tab navigation with 4 tabs
- Authentication check on mount (redirects to login if no token)
- Custom tab bar with TabItem component

### API & Authentication Architecture

**Complete API scaffold with authentication system:**

- **API Client**: [lib/api/client.ts](lib/api/client.ts) - Axios instance with interceptors
- **Auth API**: [lib/api/auth.ts](lib/api/auth.ts) - Login, register, logout, profile endpoints
- **Regions API**: [lib/api/regions.ts](lib/api/regions.ts) - Province and regency data
- **Auth Store**: [lib/stores/authStore.ts](lib/stores/authStore.ts) - Zustand store for auth state
- **Auth Hooks**: [lib/hooks/useAuth.ts](lib/hooks/useAuth.ts) - React Query hooks (useLogin, useRegister, useLogout)
- **Region Hooks**: [lib/hooks/useRegions.ts](lib/hooks/useRegions.ts) - React Query hooks for regions

**Token-based authentication flow:**
- Login/register stores token in Expo SecureStore (encrypted)
- API client automatically adds Bearer token to all authenticated requests
- 401 responses trigger automatic logout and redirect to login
- Auth state managed via Zustand + React Query

**API Base URL**: `https://admin.tps3r.test-codenesia.com/api`

See [lib/README.md](lib/README.md) for detailed usage and [ARCHITECTURE.md](ARCHITECTURE.md) for flow diagrams.

### Styling System

**Dual approach**: NativeWind (Tailwind) + custom StyleSheet constants

- **NativeWind**: Configured in [tailwind.config.js](tailwind.config.js), imported via `global.css`
- **Custom styles**: Defined in [constant/styles.ts](constant/styles.ts) (GlobalStyles, HomeStyles, LoginStyles, etc.)
- **Colors**: Centralized color palette in [constant/colors.ts](constant/colors.ts)
  - Primary: green variants (#264B32, #54745E, #F1F4ED)
  - Secondary: orange (#F68000), teal (#1ABC9C)
  - Brand colors follow green/eco theme

### Component Organization

Reusable components in `/components`:
- **Button.tsx**: Primary button with variants
- **Header.tsx**: App header with branch/user info
- **HeaderStat.tsx**: Statistics display header
- **Icon.tsx**: FontAwesome icon wrapper
- **IconInfo.tsx**: Icon with background styling
- **TabItem.tsx**: Custom tab bar item
- **TabsFilter.tsx**: Filter tabs component
- **UploadPhoto.tsx**: Image picker component
- **Container.tsx**: Layout wrapper

### Path Aliases

TypeScript path alias `@/*` maps to root directory:
```typescript
import { Colors } from '@/constant/colors';
import { Button } from '@/components/Button';
```

## Key Patterns

### Screen Structure Pattern
```typescript
<SafeAreaView style={GlobalStyles.container}>
  <StatusBar style="dark" translucent />
  <Header />
  <KeyboardAwareScrollView bottomOffset={62}>
    <View style={GlobalStyles.content}>
      {/* Screen content */}
    </View>
  </KeyboardAwareScrollView>
</SafeAreaView>
```

### Navigation
- Use `expo-router` hooks: `useRouter()`, `router.push()`, `router.replace()`
- Type-safe routes with `RelativePathString`
- Route paths use group syntax: `/(base)/index`, `/(auth)/login`

### Form Inputs
- Use `KeyboardAwareScrollView` for forms
- Add `KeyboardToolbar` for better keyboard handling
- Form styling via `GlobalStyles.formControl`, `GlobalStyles.textInput`

## Platform Support

- **iOS**: Bundle identifier `com.tps3r.app`
- **Android**: Package `com.tps3r.app`
- **Web**: Metro bundler with static output

## Adding New API Endpoints

To add new endpoints, follow this pattern:

1. **Define types** in [lib/types/api.ts](lib/types/api.ts)
2. **Create API service** in `lib/api/your-feature.ts`
3. **Export** from [lib/api/index.ts](lib/api/index.ts)
4. **Create hooks** in `lib/hooks/useYourFeature.ts`
5. **Use in components** with React Query patterns

See [lib/api/EXAMPLE.md](lib/api/EXAMPLE.md) for detailed examples.

## Important Notes

- App uses typed routes (experiments.typedRoutes: true)
- Portrait orientation only
- Light mode UI (userInterfaceStyle: 'light')
- Custom fonts must be loaded before rendering (see [app/_layout.tsx](app/_layout.tsx))
- **Never store tokens in AsyncStorage** - always use SecureStore
- All API requests automatically include auth token from interceptor
- Session expiration (401) is handled automatically by redirecting to login
