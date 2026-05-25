# Bug Fix: API Response Structure Mismatch

## Problem

Login berhasil tetapi user tidak diarahkan ke dashboard, malah kembali ke halaman login. Ini terjadi karena struktur response API berbeda dengan yang diharapkan kode.

### Response API yang Sebenarnya
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "token": "2|iAiKHzHIAtbJbo7Np9Ia9i9EPAaxUpdPFM3rqqnEbdb058bf",
    "user": {
      "id": 17,
      "name": "TPS3R Administrator",
      "email": "tps3r.admin@admin-tps3r.com",
      "user_type": "admin",
      "is_active": true,
      "role": {
        "id": 5,
        "name": "tps3r_admin"
      }
    }
  }
}
```

### Response yang Diharapkan Kode (Salah)
```json
{
  "token": "...",
  "user": {...}
}
```

## Root Cause

1. **Token tidak tersimpan** karena kode mencari `response.data.token` tetapi seharusnya `response.data.data.token`
2. **User tidak tersimpan** karena kode mencari `response.data.user` tetapi seharusnya `response.data.data.user`
3. **Auth state tidak ter-update** karena user & token tidak tersimpan dengan benar
4. **Redirect gagal** karena `isAuthenticated` tetap `false`

## Solution

### 1. Update Type Definitions ([lib/types/api.ts](lib/types/api.ts))

**Before:**
```typescript
export interface LoginResponse {
  user: User;
  token: string;
}
```

**After:**
```typescript
export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface User {
  id: number;
  name: string;
  email: string;
  user_type?: string;     // Added
  is_active?: boolean;    // Added
  role?: {                // Added
    id: number;
    name: string;
  };
  // ... other fields
}
```

### 2. Update API Service ([lib/api/auth.ts](lib/api/auth.ts))

**Before:**
```typescript
login: async (credentials: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>('/auth/login', credentials);

  if (response.data.token) {  // ❌ Wrong path
    await SecureStore.setItemAsync('auth_token', response.data.token);
    await SecureStore.setItemAsync('user_data', JSON.stringify(response.data.user));
  }

  return response.data;
}
```

**After:**
```typescript
login: async (credentials: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>('/auth/login', credentials);

  if (response.data.data.token) {  // ✅ Correct path
    await SecureStore.setItemAsync('auth_token', response.data.data.token);
    await SecureStore.setItemAsync('user_data', JSON.stringify(response.data.data.user));
  }

  return response.data;
}
```

### 3. Update Hooks ([lib/hooks/useAuth.ts](lib/hooks/useAuth.ts))

**Before:**
```typescript
onSuccess: (data) => {
  setUser(data.user);  // ❌ Wrong path
  setAuthenticated(true);
  router.replace('/(base)');
}
```

**After:**
```typescript
onSuccess: (response) => {
  setUser(response.data.user);  // ✅ Correct path
  setAuthenticated(true);
  router.replace('/(base)');
}
```

## Flow After Fix

```
User enters credentials
  ↓
Login API returns:
{
  "success": true,
  "data": {
    "token": "...",
    "user": {...}
  }
}
  ↓
authApi.login() extracts response.data.data.token & response.data.data.user
  ↓
Token & user saved to SecureStore ✅
  ↓
useLogin hook sets user in Zustand store ✅
  ↓
isAuthenticated = true ✅
  ↓
router.replace('/(base)') redirects to dashboard ✅
```

## Files Modified

1. [lib/types/api.ts](lib/types/api.ts) - Updated `LoginResponse`, `RegisterResponse`, and `User` types
2. [lib/api/auth.ts](lib/api/auth.ts) - Fixed data extraction path
3. [lib/hooks/useAuth.ts](lib/hooks/useAuth.ts) - Fixed user extraction path

## Testing

### Test Login Flow
1. Open login screen
2. Enter valid credentials
3. Click "Login"
4. **Expected**: Redirect to dashboard with user data loaded
5. **Verify**:
   - Token saved in SecureStore
   - User data saved in SecureStore
   - Zustand store has user object
   - `isAuthenticated = true`

### Test Error Handling
1. Enter wrong credentials
2. Click "Login"
3. **Expected**: Error alert shown "Email atau password salah"
4. **Verify**: No redirect, stays on login screen

## API Contract

The app now correctly handles this API response structure:

```typescript
{
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      name: string;
      email: string;
      user_type: string;
      is_active: boolean;
      role: {
        id: number;
        name: string;
      }
    }
  }
}
```

Same structure applies to register endpoint.
