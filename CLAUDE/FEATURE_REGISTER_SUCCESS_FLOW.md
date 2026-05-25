# Feature: Register Success Flow with Admin Verification

## Overview

Updated registration flow to show success message and redirect to login, since registered accounts require admin verification before they can be used.

## Problem

**Before:**
- Registration would try to auto-login after success
- But API doesn't return token (user not active yet)
- Auto-login fails, user confused
- No feedback about verification requirement

## Solution

### Register Flow

```
User fills registration form
  ↓
Clicks "Daftar Langsung"
  ↓
API: POST /auth/register
  ↓
Response 201:
{
  "success": true,
  "message": "Registrasi berhasil! Akun Anda akan diaktifkan setelah verifikasi oleh administrator.",
  "data": {
    "user": {
      "id": 44,
      "name": "Testing2",
      "email": "testing2@gmail.com",
      "user_type": "admin",
      "is_active": false    // ⚠️ Not active yet
    }
    // ❌ No token (because not active)
  }
}
  ↓
Show Success Alert:
  Title: "Registrasi Berhasil!"
  Message: "Akun Anda akan diaktifkan setelah verifikasi oleh administrator.
            Silakan login setelah akun diaktifkan."
  Button: "OK"
  ↓
User clicks "OK"
  ↓
Redirect to Login screen ✅
  ↓
User waits for admin to activate account
  ↓
Admin activates account
  ↓
User can now login ✅
```

## Code Changes

### 1. Updated RegisterResponse Type ([lib/types/api.ts](lib/types/api.ts))

**Before:**
```typescript
export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;  // ❌ Always expected
  };
}
```

**After:**
```typescript
export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token?: string;  // ✅ Optional (won't exist for unverified users)
  };
}
```

### 2. Updated Register API ([lib/api/auth.ts](lib/api/auth.ts))

**Before:**
```typescript
register: async (data: RegisterRequest): Promise<RegisterResponse> => {
  const response = await apiClient.post<RegisterResponse>('/auth/register', data);

  // Try to store token (but it doesn't exist)
  if (response.data.data.token) {
    await SecureStore.setItemAsync('auth_token', response.data.data.token);
    await SecureStore.setItemAsync('user_data', JSON.stringify(response.data.data.user));
  }

  return response.data;
}
```

**After:**
```typescript
register: async (data: RegisterRequest): Promise<RegisterResponse> => {
  const response = await apiClient.post<RegisterResponse>('/auth/register', data);

  // Note: Register doesn't return token because account needs admin verification
  // User will need to login after admin activates their account
  // No token storage here

  return response.data;
}
```

### 3. Updated useRegister Hook ([lib/hooks/useAuth.ts](lib/hooks/useAuth.ts))

**Before:**
```typescript
export function useRegister() {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: (response) => {
      setUser(response.data.user);      // ❌ User not logged in
      setAuthenticated(true);            // ❌ Not authenticated yet
      router.replace('/(base)');         // ❌ Wrong destination
    },
  });
}
```

**After:**
```typescript
export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    // ✅ Don't auto-login, let component handle success message
  });
}
```

### 4. Updated Register Component ([app/(auth)/register.tsx](app/(auth)/register.tsx))

**Before:**
```typescript
registerMutation.mutate(data, {
  onError: (error: any) => {
    Alert.alert('Registrasi Gagal', error.message);
  },
});
```

**After:**
```typescript
registerMutation.mutate(data, {
  onSuccess: (response) => {
    Alert.alert(
      'Registrasi Berhasil!',
      response.message ||
        'Akun Anda akan diaktifkan setelah verifikasi oleh administrator. Silakan login setelah akun diaktifkan.',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]
    );
  },
  onError: (error: any) => {
    const message = error.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.';
    Alert.alert('Registrasi Gagal', message);
  },
});
```

## User Experience

### Success Flow

1. User fills all registration fields
2. Clicks "Daftar Langsung"
3. Button shows "Mendaftar..." (loading state)
4. API call succeeds (201 Created)
5. Alert appears:
   - ✅ **Title**: "Registrasi Berhasil!"
   - ✅ **Message**: Full explanation from API
   - ✅ **Button**: "OK"
6. User taps "OK"
7. Redirected to login screen
8. User sees familiar login screen
9. User knows to wait for admin verification
10. When admin activates, user can login

### Error Flow

1. User fills form
2. Clicks "Daftar Langsung"
3. API returns error (e.g., email already exists)
4. Alert appears:
   - ❌ **Title**: "Registrasi Gagal"
   - ❌ **Message**: Error from API
   - ❌ **Button**: "OK"
5. User stays on register screen
6. Can fix and try again

## API Contract

### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Registrasi berhasil! Akun Anda akan diaktifkan setelah verifikasi oleh administrator.",
  "data": {
    "user": {
      "id": 44,
      "name": "Testing2",
      "email": "testing2@gmail.com",
      "user_type": "admin",
      "is_active": false
    }
  }
}
```

**Note:** No `token` field because user is not active.

### Error Response (422 Validation Error)

```json
{
  "success": false,
  "message": "Email sudah terdaftar",
  "errors": {
    "email": ["Email sudah terdaftar"]
  }
}
```

## Files Modified

1. [lib/types/api.ts](lib/types/api.ts) - Made `token` optional in `RegisterResponse`
2. [lib/api/auth.ts](lib/api/auth.ts) - Removed token storage logic from register
3. [lib/hooks/useAuth.ts](lib/hooks/useAuth.ts) - Removed auto-login from useRegister
4. [app/(auth)/register.tsx](app/(auth)/register.tsx) - Added success alert with redirect

## Testing

### Test Success Flow
1. Open register screen
2. Fill all fields correctly
3. Click "Daftar Langsung"
4. **Verify**:
   - Button shows "Mendaftar..."
   - API called with correct data
   - Alert appears with success message
   - Message mentions admin verification
5. Click "OK" on alert
6. **Verify**:
   - Redirected to login screen
   - No token stored
   - User not logged in

### Test Error Flow
1. Try to register with existing email
2. **Verify**:
   - Alert shows "Registrasi Gagal"
   - Error message from API displayed
   - Stays on register screen

### Test Login After Registration
1. Register new account (success)
2. Try to login immediately
3. **Verify**:
   - Login fails (account not active)
   - Error: "Akun Anda belum diaktifkan" or similar
4. Wait for admin to activate
5. Try login again
6. **Verify**:
   - Login succeeds ✅
   - Redirected to dashboard ✅

## Benefits

✅ **Clear Communication**: User knows they need to wait
✅ **No Confusion**: No failed auto-login attempt
✅ **Proper Flow**: Register → Alert → Login → Wait → Admin Activates → Login
✅ **Error Handling**: Clear error messages
✅ **Type Safety**: Optional token reflects real API behavior

## Admin Workflow

1. User registers
2. Admin receives notification (backend)
3. Admin reviews registration
4. Admin activates account:
   - Sets `is_active = true`
   - May send email notification
5. User can now login

## Security

✅ **No auto-login**: Prevents unauthorized access
✅ **Admin verification**: Ensures only approved users
✅ **No token leakage**: No token stored before activation
✅ **Clear status**: `is_active: false` indicates pending
