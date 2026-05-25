# Feature: Integrated Logout with API

## Overview

Updated profile page to properly integrate with the logout API instead of just redirecting to login screen.

## Changes Made

### Before
```typescript
<TouchableOpacity onPress={() => router.push('/(auth)/login')}>
  <Text>Logout</Text>
</TouchableOpacity>
```

**Issues:**
- ❌ No API call to server
- ❌ Token not cleared from server
- ❌ No confirmation dialog
- ❌ User data not displayed
- ❌ Direct navigation without cleanup

### After
```typescript
const logoutMutation = useLogout();
const { user } = useAuth();

const handleLogout = () => {
  Alert.alert('Konfirmasi Logout', 'Apakah Anda yakin ingin keluar?', [
    { text: 'Batal', style: 'cancel' },
    {
      text: 'Logout',
      style: 'destructive',
      onPress: () => logoutMutation.mutate()
    }
  ]);
};
```

**Improvements:**
- ✅ Calls logout API on server
- ✅ Clears token from SecureStore
- ✅ Clears Zustand auth state
- ✅ Shows confirmation dialog
- ✅ Displays user info (name, email, role)
- ✅ Loading state during logout
- ✅ Proper cleanup before redirect

## New Features

### 1. User Profile Display

Shows current logged-in user information:
```typescript
{user && (
  <View>
    <Text>{user.name}</Text>           // TPS3R Administrator
    <Text>{user.email}</Text>          // tps3r.admin@admin-tps3r.com
    {user.role && (
      <Text>{user.role.name}</Text>    // tps3r_admin
    )}
  </View>
)}
```

### 2. Confirmation Dialog

Prevents accidental logout with a confirmation alert:
- **Batal** button (cancel style) - dismisses dialog
- **Logout** button (destructive/red style) - proceeds with logout

### 3. Loading State

Shows loading text while API call is in progress:
```typescript
<Text>
  {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
</Text>
```

### 4. Visual Feedback

- Icon background changed from gray to red for logout action
- Button disabled during logout process
- Loading text displayed

## Flow

```
User clicks Logout button
  ↓
Confirmation dialog appears
  ↓
User confirms "Logout"
  ↓
Button shows "Logging out..."
  ↓
API call: POST /auth/logout
  ↓
Token invalidated on server ✅
  ↓
Token cleared from SecureStore ✅
  ↓
User data cleared from SecureStore ✅
  ↓
Zustand state reset:
  - user = null
  - isAuthenticated = false
  ↓
Redirect to /(auth)/login ✅
```

## Files Modified

- [app/(base)/profile.tsx](app/(base)/profile.tsx) - Integrated logout API and user display

## API Endpoints Used

### POST /auth/logout
Invalidates the user's token on the server.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logout berhasil"
}
```

## Testing

### Test Logout Flow
1. Login to the app
2. Navigate to Profile tab
3. **Verify**: User name, email, and role are displayed
4. Click "Logout" button
5. **Verify**: Confirmation dialog appears
6. Click "Batal"
7. **Verify**: Dialog closes, stays on profile
8. Click "Logout" again
9. Click "Logout" in dialog
10. **Verify**:
    - Button shows "Logging out..."
    - API call made to /auth/logout
    - Redirects to login screen
    - Token cleared from storage
    - Cannot navigate back to protected routes

### Test Session State
1. After logout, close and reopen app
2. **Verify**: Shows login screen (not dashboard)
3. Try to manually navigate to /(base)
4. **Verify**: Redirected to login

## Security Considerations

- ✅ Token invalidated on server (prevents reuse)
- ✅ Token removed from device storage
- ✅ Auth state cleared from memory
- ✅ User cannot access protected routes after logout
- ✅ Confirmation prevents accidental logout

## UI/UX Improvements

1. **User Context**: Shows who is logged in
2. **Confirmation**: Prevents mistakes
3. **Feedback**: Loading state shows progress
4. **Visual**: Red icon indicates destructive action
5. **Accessibility**: Disabled state prevents double-click

## Code Quality

- Removed unused imports (useState, Modal, Button, router)
- Uses proper React Query mutation hooks
- Follows existing code patterns
- TypeScript type safety maintained
- Proper error handling through mutation callbacks
