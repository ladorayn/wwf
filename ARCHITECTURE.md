# TPS3R Architecture

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Opens App                          │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│         app/(base)/_layout.tsx - initializeAuth()               │
│         Checks SecureStore for token                            │
└───────────────────┬───────────────────────┬─────────────────────┘
                    │                       │
         Token Found│                       │No Token
                    ▼                       ▼
    ┌───────────────────────┐   ┌──────────────────────┐
    │ Load User from Store  │   │  Redirect to Login   │
    │ isAuthenticated=true  │   │ isAuthenticated=false│
    └───────┬───────────────┘   └──────────┬───────────┘
            │                              │
            ▼                              ▼
    ┌───────────────────┐       ┌──────────────────┐
    │ Show Dashboard    │       │  Show Login Form │
    │ (Base Layout)     │       └────────┬─────────┘
    └───────────────────┘                │
                                         │ User Submits
                                         ▼
                            ┌─────────────────────────┐
                            │  useLogin() mutation    │
                            │  POST /auth/login       │
                            └──────────┬──────────────┘
                                       │
                        Success        │         Error
                        ┌──────────────┴──────────────┐
                        ▼                             ▼
            ┌───────────────────────┐     ┌──────────────────┐
            │ Save token to Store   │     │  Show Error Alert│
            │ Update Zustand state  │     └──────────────────┘
            │ Redirect to Dashboard │
            └───────────────────────┘
```

## API Request Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     Component calls hook                        │
│              e.g., loginMutation.mutate(data)                   │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                  React Query Hook (useLogin)                    │
│              lib/hooks/useAuth.ts                               │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API Service (authApi)                        │
│              lib/api/auth.ts                                    │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Axios Client Instance                        │
│              lib/api/client.ts                                  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │          Request Interceptor                          │    │
│  │  - Get token from SecureStore                         │    │
│  │  - Add Authorization: Bearer {token}                  │    │
│  └───────────────────────────────────────────────────────┘    │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   API Server          │
                    │   /api/auth/login     │
                    └───────┬───────────────┘
                            │
                            │ Response
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Response Interceptor                         │
│  - Check for 401 with message "Unauthenticated."               │
│  - If session expired: Clear token, redirect to login          │
│  - If login failure: Pass error to component                   │
│  - Return response or error                                     │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API Service Handler                          │
│  - Store token in SecureStore (on login/register)               │
│  - Return data to hook                                          │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    React Query Callbacks                        │
│  onSuccess: Update Zustand store, navigate                      │
│  onError: Show error to user                                    │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                          UI Layer                                │
│                  (React Components)                              │
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐           │
│  │ Login.tsx   │  │ Register.tsx │  │ Profile.tsx │           │
│  └──────┬──────┘  └──────┬───────┘  └──────┬──────┘           │
└─────────┼─────────────────┼─────────────────┼──────────────────┘
          │                 │                 │
          │ useLogin()      │ useRegister()   │ useAuth()
          │                 │                 │
┌─────────▼─────────────────▼─────────────────▼──────────────────┐
│                       Hooks Layer                               │
│                  (React Query + Zustand)                        │
│                                                                 │
│  ┌──────────────────────┐         ┌──────────────────────┐    │
│  │  lib/hooks/          │         │  lib/stores/         │    │
│  │  - useAuth.ts        │◄────────┤  - authStore.ts      │    │
│  │  - useRegions.ts     │         │    (Zustand)         │    │
│  │  (React Query)       │         └──────────────────────┘    │
│  └──────────┬───────────┘                                      │
└─────────────┼──────────────────────────────────────────────────┘
              │
              │ API calls
              │
┌─────────────▼──────────────────────────────────────────────────┐
│                       API Layer                                 │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  lib/api/                                               │  │
│  │  - auth.ts (login, register, logout, getProfile)       │  │
│  │  - regions.ts (getProvinces, getRegencies)             │  │
│  │  - client.ts (axios + interceptors)                    │  │
│  └─────────────────────┬───────────────────────────────────┘  │
└────────────────────────┼──────────────────────────────────────┘
                         │
                         │ HTTP Requests
                         │
┌────────────────────────▼──────────────────────────────────────┐
│                    Secure Storage                              │
│                 (Expo SecureStore)                             │
│                                                                │
│  - auth_token (encrypted)                                     │
│  - user_data (encrypted)                                      │
└────────────────────────────────────────────────────────────────┘
```

## State Management

### Zustand (Client State)
- **authStore**: User authentication state
  - `user`: Current user object
  - `isAuthenticated`: Boolean flag
  - `isLoading`: Loading state
  - `setUser()`, `logout()`, `initializeAuth()`

### React Query (Server State)
- Caches API responses
- Automatic refetching and cache invalidation
- Optimistic updates
- Query keys: `['profile']`, `['provinces']`, `['regencies', provinceId]`

## File Organization

```
app/
├── _layout.tsx              # Root layout (QueryProvider)
├── (auth)/
│   ├── login.tsx           # Login screen (useLogin)
│   └── register.tsx        # Register screen (useRegister, useProvinces, useRegencies)
└── (base)/
    ├── _layout.tsx         # Tab layout (auth check)
    └── index.tsx           # Dashboard

lib/
├── api/
│   ├── client.ts           # Axios instance + interceptors
│   ├── auth.ts             # Auth endpoints
│   ├── regions.ts          # Region endpoints
│   └── index.ts            # Exports
├── hooks/
│   ├── useAuth.ts          # Auth React Query hooks
│   └── useRegions.ts       # Region React Query hooks
├── stores/
│   └── authStore.ts        # Zustand auth store
├── providers/
│   └── QueryProvider.tsx   # React Query provider
└── types/
    └── api.ts              # TypeScript types
```

## Security Layers

1. **Transport**: HTTPS only
2. **Storage**: Expo SecureStore (encrypted)
3. **Authentication**: Bearer tokens
4. **Session Management**: Auto-logout on 401
5. **Type Safety**: Full TypeScript coverage

## Key Features

✅ **Automatic Token Management**: Tokens stored securely, injected automatically
✅ **Session Expiration**: Auto-redirect on 401
✅ **Loading States**: Built-in pending states
✅ **Error Handling**: Structured error responses
✅ **Type Safety**: Full TypeScript support
✅ **Cache Management**: React Query auto-caching
✅ **Optimistic Updates**: Immediate UI feedback
