# API & Store Documentation

## Structure

```
lib/
├── api/              # API client and endpoints
│   ├── client.ts     # Axios instance with interceptors
│   ├── auth.ts       # Authentication endpoints
│   ├── regions.ts    # Regions endpoints
│   └── index.ts      # Export all APIs
├── hooks/            # React Query hooks
│   ├── useAuth.ts    # Auth hooks (useLogin, useRegister, useLogout)
│   └── useRegions.ts # Region hooks (useProvinces, useRegencies)
├── stores/           # Zustand stores
│   └── authStore.ts  # Auth state management
├── providers/        # React providers
│   └── QueryProvider.tsx # React Query provider
└── types/            # TypeScript types
    └── api.ts        # API types
```

## Usage

### Authentication

#### Login
```typescript
import { useLogin } from '@/lib/hooks/useAuth';

const LoginComponent = () => {
  const loginMutation = useLogin();

  const handleLogin = () => {
    loginMutation.mutate(
      { email: 'user@example.com', password: 'password' },
      {
        onSuccess: (data) => {
          console.log('Login success:', data);
        },
        onError: (error) => {
          console.error('Login failed:', error);
        },
      }
    );
  };

  return (
    <button
      onClick={handleLogin}
      disabled={loginMutation.isPending}>
      {loginMutation.isPending ? 'Logging in...' : 'Login'}
    </button>
  );
};
```

#### Register
```typescript
import { useRegister } from '@/lib/hooks/useAuth';

const RegisterComponent = () => {
  const registerMutation = useRegister();

  const handleRegister = () => {
    registerMutation.mutate({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      password_confirmation: 'password123',
      tps3r_name: 'TPS3R Kalan',
      province_id: '31',
      regency_id: '3171',
      address: 'Jl. Example No. 123',
    });
  };
};
```

#### Logout
```typescript
import { useLogout } from '@/lib/hooks/useAuth';

const LogoutButton = () => {
  const logoutMutation = useLogout();

  return (
    <button onClick={() => logoutMutation.mutate()}>
      Logout
    </button>
  );
};
```

#### Access Auth State
```typescript
import { useAuth } from '@/lib/hooks/useAuth';

const ProfileComponent = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return <div>Welcome, {user?.name}</div>;
};
```

### Regions

#### Get Provinces
```typescript
import { useProvinces } from '@/lib/hooks/useRegions';

const ProvinceSelect = () => {
  const { data: provinces, isLoading } = useProvinces();

  if (isLoading) return <div>Loading...</div>;

  return (
    <select>
      {provinces?.map(province => (
        <option key={province.id} value={province.id}>
          {province.name}
        </option>
      ))}
    </select>
  );
};
```

#### Get Regencies
```typescript
import { useRegencies } from '@/lib/hooks/useRegions';

const RegencySelect = ({ provinceId }: { provinceId: string }) => {
  const { data: regencies, isLoading } = useRegencies(provinceId);

  if (isLoading) return <div>Loading...</div>;

  return (
    <select>
      {regencies?.map(regency => (
        <option key={regency.id} value={regency.id}>
          {regency.name}
        </option>
      ))}
    </select>
  );
};
```

### Direct API Calls

If you need to call the API directly without React Query:

```typescript
import { authApi, regionsApi } from '@/lib/api';

// Login
const loginData = await authApi.login({ email, password });

// Get provinces
const provinces = await regionsApi.getProvinces();

// Check if authenticated
const isAuth = await authApi.isAuthenticated();
```

## Features

### Automatic Token Management
- Tokens are automatically stored in Expo SecureStore on login/register
- All authenticated requests automatically include the Bearer token
- Token is cleared on logout or 401 response

### Session Expiration Handling
- API client detects 401 responses with message "Unauthenticated."
- Distinguishes between session expiration and login failures
- Login failures (401 with other messages) are passed to component error handlers
- Session expiration triggers automatic credential cleanup and redirect to login
- Implemented in [lib/api/client.ts](lib/api/client.ts)

### Type Safety
- All API requests/responses are fully typed
- Type definitions in [lib/types/api.ts](lib/types/api.ts)

### State Management
- Zustand for auth state (user, isAuthenticated, isLoading)
- React Query for server state caching and synchronization
- Automatic refetch and cache invalidation

## API Base URL

Current: `https://admin.tps3r.test-codenesia.com/api`

To change, update `API_BASE_URL` in [lib/api/client.ts](lib/api/client.ts)

## Security

- Tokens stored in Expo SecureStore (encrypted)
- Never store tokens in AsyncStorage
- All API calls use HTTPS
- Automatic session cleanup on expiration
