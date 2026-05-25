# Bug Fix: Session Expiration vs Login Failure

## Problem

When login failed with invalid credentials (401 status), the API interceptor was incorrectly treating it as a session expiration and redirecting to login, preventing error messages from being displayed to the user.

### Original Behavior
```
User enters wrong password
  ↓
API returns 401 {"message": "Email atau password salah"}
  ↓
Interceptor sees 401
  ↓
Clears token & redirects to login
  ↓
Error message never shown ❌
```

## Solution

Modified the response interceptor in [lib/api/client.ts](lib/api/client.ts) to distinguish between:
- **Session expiration**: 401 with message `"Unauthenticated."`
- **Login failure**: 401 with any other message (e.g., `"Email atau password salah"`)

### New Behavior
```
User enters wrong password
  ↓
API returns 401 {"message": "Email atau password salah"}
  ↓
Interceptor sees 401 but message ≠ "Unauthenticated."
  ↓
Error passed to component's onError handler
  ↓
Alert shown to user ✅
```

```
User's session expires (token invalid)
  ↓
API returns 401 {"message": "Unauthenticated."}
  ↓
Interceptor sees 401 AND message === "Unauthenticated."
  ↓
Clears token & redirects to login ✅
```

## Code Changes

### Before
```typescript
if (status === 401) {
  // Always clear and redirect
  await SecureStore.deleteItemAsync('auth_token');
  await SecureStore.deleteItemAsync('user_data');
  router.replace('/(auth)/login');
}
```

### After
```typescript
if (status === 401 && message === 'Unauthenticated.') {
  // Only clear and redirect for session expiration
  await SecureStore.deleteItemAsync('auth_token');
  await SecureStore.deleteItemAsync('user_data');
  router.replace('/(auth)/login');
}
// Other 401 errors are passed through to component handlers
```

## Testing

### Test Case 1: Invalid Login
1. Enter wrong email/password
2. Click Login
3. **Expected**: Error alert shows "Email atau password salah"
4. **No redirect should happen**

### Test Case 2: Session Expiration
1. Login successfully
2. Invalidate token on server (or wait for expiration)
3. Make any authenticated API call
4. **Expected**: Automatic logout and redirect to login screen

### Test Case 3: Valid Login
1. Enter correct credentials
2. Click Login
3. **Expected**: Navigate to dashboard

## Files Modified

- [lib/api/client.ts](lib/api/client.ts) - Response interceptor logic
- [lib/README.md](lib/README.md) - Updated session handling documentation
- [ARCHITECTURE.md](ARCHITECTURE.md) - Updated flow diagram

## API Contract

The fix relies on the API returning:
- **Login failure**: `{"success": false, "message": "Email atau password salah"}`
- **Session expired**: `{"message": "Unauthenticated."}`

If the API changes this contract, the interceptor condition must be updated.
