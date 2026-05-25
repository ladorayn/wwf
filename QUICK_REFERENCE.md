# Quick Reference - TPS3R API & Auth

## Common Tasks

### 🔐 Authentication

#### Login
```typescript
import { useLogin } from '@/lib/hooks/useAuth';

const loginMutation = useLogin();

loginMutation.mutate(
  { email: 'user@example.com', password: 'password' },
  {
    onError: (error: any) => {
      Alert.alert('Error', error.response?.data?.message || 'Login failed');
    }
  }
);
```

#### Get Current User
```typescript
import { useAuth } from '@/lib/hooks/useAuth';

const { user, isAuthenticated } = useAuth();

if (isAuthenticated) {
  console.log(user.name, user.email);
}
```

#### Logout
```typescript
import { useLogout } from '@/lib/hooks/useAuth';

const logoutMutation = useLogout();
logoutMutation.mutate(); // Auto redirects to login
```

### 📍 Regions

#### Province Dropdown
```typescript
import { useProvinces } from '@/lib/hooks/useRegions';

const { data: provinces, isLoading } = useProvinces();

<Picker
  selectedValue={provinceId}
  onValueChange={setProvinceId}>
  <Picker.Item value="" label="Pilih Provinsi" />
  {provinces?.map(p => (
    <Picker.Item key={p.id} value={p.id} label={p.name} />
  ))}
</Picker>
```

#### Regency Dropdown (dependent on province)
```typescript
import { useRegencies } from '@/lib/hooks/useRegions';

const { data: regencies } = useRegencies(provinceId);

<Picker
  selectedValue={regencyId}
  onValueChange={setRegencyId}
  enabled={!!provinceId}>
  <Picker.Item value="" label="Pilih Kabupaten/Kota" />
  {regencies?.map(r => (
    <Picker.Item key={r.id} value={r.id} label={r.name} />
  ))}
</Picker>
```

### 🔧 Direct API Calls

#### Without React Query
```typescript
import { authApi, regionsApi } from '@/lib/api';

// Login
const { user, token } = await authApi.login({ email, password });

// Get provinces
const provinces = await regionsApi.getProvinces();

// Check auth
const isAuth = await authApi.isAuthenticated();

// Get token
const token = await authApi.getToken();
```

### ⚡ Loading & Error States

#### Show Loading
```typescript
const mutation = useLogin();

<Button
  title={mutation.isPending ? 'Loading...' : 'Login'}
  disabled={mutation.isPending}
  onPress={handleLogin}
/>
```

#### Handle Errors
```typescript
mutation.mutate(data, {
  onError: (error: any) => {
    const message = error.response?.data?.message || 'Failed';
    const errors = error.response?.data?.errors; // Validation errors

    Alert.alert('Error', message);
  }
});
```

## File Locations

| What | Where |
|------|-------|
| API Config | `lib/api/client.ts` |
| Auth API | `lib/api/auth.ts` |
| Auth Hooks | `lib/hooks/useAuth.ts` |
| Auth Store | `lib/stores/authStore.ts` |
| Types | `lib/types/api.ts` |
| React Query Provider | `lib/providers/QueryProvider.tsx` |

## Environment

- **API Base URL**: `https://admin.tps3r.test-codenesia.com/api`
- **Token Storage**: Expo SecureStore (key: `auth_token`)
- **User Data**: Expo SecureStore (key: `user_data`)

## Important Commands

```bash
npm start              # Start dev server
npm run ios            # Run iOS
npm run android        # Run Android
npm run format         # Format code
npm run lint           # Lint code
```

## Common Issues

### Token not being sent
- Check if API client is imported from `lib/api/client`
- Verify token exists: `await SecureStore.getItemAsync('auth_token')`

### 401 Errors
- User will automatically be logged out and redirected to login
- Check if token is valid on server side

### Type Errors
- Ensure types are imported from `@/lib/types/api`
- Run `npm run format` to fix formatting

## Security Notes

✅ **DO**: Use SecureStore for tokens
✅ **DO**: Let interceptors handle token injection
✅ **DO**: Use HTTPS endpoints only

❌ **DON'T**: Store tokens in AsyncStorage
❌ **DON'T**: Manually add Authorization headers
❌ **DON'T**: Commit API keys or tokens

## React Query Tips

### Invalidate cache after mutation
```typescript
import { useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();

// After creating/updating/deleting
queryClient.invalidateQueries({ queryKey: ['resource-name'] });
```

### Refetch on demand
```typescript
const { data, refetch } = useProvinces();

<Button title="Refresh" onPress={() => refetch()} />
```

### Optimistic updates
```typescript
const mutation = useMutation({
  mutationFn: updateData,
  onMutate: async (newData) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ['data'] });

    // Snapshot previous value
    const previous = queryClient.getQueryData(['data']);

    // Optimistically update
    queryClient.setQueryData(['data'], newData);

    return { previous };
  },
  onError: (err, newData, context) => {
    // Rollback on error
    queryClient.setQueryData(['data'], context.previous);
  },
});
```
