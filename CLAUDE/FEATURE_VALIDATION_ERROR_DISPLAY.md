# Feature: Validation Error Display

## Overview

Improved error handling to display detailed validation errors from API responses in a user-friendly format.

## Problem

**Before:**
```
Alert: "Login Gagal"
Message: "Validation error"
```

User doesn't know which field has error or what the error is.

## Solution

### Error Response Format (from API)

```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": [
      "Email sudah terdaftar"
    ],
    "password": [
      "Password minimal 8 karakter"
    ]
  }
}
```

### Display Format (in Alert)

```
┌─────────────────────────────────────────┐
│        Registrasi Gagal ❌              │
│                                         │
│  Validation error                      │
│                                         │
│  • Email: Email sudah terdaftar        │
│  • Password: Password minimal 8 karakter│
│                                         │
│              [ OK ]                     │
└─────────────────────────────────────────┘
```

## Implementation

### 1. Error Handler Utility ([lib/utils/errorHandler.ts](lib/utils/errorHandler.ts))

Created reusable function to format error messages:

```typescript
export function formatErrorMessage(error: any): string {
  const errorData = error.response?.data;
  let message = errorData?.message || 'Terjadi kesalahan. Silakan coba lagi.';

  // Check for validation errors
  if (errorData?.errors) {
    const validationErrors = Object.entries(errorData.errors)
      .map(([field, messages]: [string, any]) => {
        const fieldName = getFieldLabel(field);
        const errorMessages = Array.isArray(messages) ? messages.join(', ') : messages;
        return `• ${fieldName}: ${errorMessages}`;
      })
      .join('\n');

    message = `${message}\n\n${validationErrors}`;
  }

  return message;
}

function getFieldLabel(field: string): string {
  const fieldLabels: Record<string, string> = {
    email: 'Email',
    password: 'Password',
    password_confirmation: 'Konfirmasi Password',
    name: 'Nama',
    tps3r_name: 'Nama TPS3R',
    province_id: 'Provinsi',
    regency_id: 'Kabupaten/Kota',
    address: 'Alamat',
  };

  return fieldLabels[field] || field;
}
```

### 2. Updated Login Error Handling ([app/(auth)/login.tsx](app/(auth)/login.tsx))

**Before:**
```typescript
onError: (error: any) => {
  const message = error.response?.data?.message || 'Login gagal. Silakan coba lagi.';
  Alert.alert('Login Gagal', message);
}
```

**After:**
```typescript
import { formatErrorMessage } from '@/lib/utils/errorHandler';

onError: (error: any) => {
  Alert.alert('Login Gagal', formatErrorMessage(error));
}
```

### 3. Updated Register Error Handling ([app/(auth)/register.tsx](app/(auth)/register.tsx))

**Before:**
```typescript
onError: (error: any) => {
  const message = error.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.';
  Alert.alert('Registrasi Gagal', message);
}
```

**After:**
```typescript
import { formatErrorMessage } from '@/lib/utils/errorHandler';

onError: (error: any) => {
  Alert.alert('Registrasi Gagal', formatErrorMessage(error));
}
```

## Examples

### Example 1: Email Already Exists

**API Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": ["Email sudah terdaftar"]
  }
}
```

**Alert Display:**
```
Registrasi Gagal

Validation error

• Email: Email sudah terdaftar
```

### Example 2: Multiple Field Errors

**API Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": ["Format email tidak valid"],
    "password": ["Password minimal 8 karakter"],
    "name": ["Nama wajib diisi"]
  }
}
```

**Alert Display:**
```
Registrasi Gagal

Validation error

• Email: Format email tidak valid
• Password: Password minimal 8 karakter
• Nama: Nama wajib diisi
```

### Example 3: Multiple Messages per Field

**API Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "password": [
      "Password minimal 8 karakter",
      "Password harus mengandung huruf dan angka"
    ]
  }
}
```

**Alert Display:**
```
Registrasi Gagal

Validation error

• Password: Password minimal 8 karakter, Password harus mengandung huruf dan angka
```

### Example 4: No Validation Errors (Regular Error)

**API Response:**
```json
{
  "success": false,
  "message": "Server sedang sibuk. Coba lagi nanti."
}
```

**Alert Display:**
```
Login Gagal

Server sedang sibuk. Coba lagi nanti.
```

## Field Label Mapping

Indonesian labels for better UX:

| API Field | Display Label |
|-----------|---------------|
| `email` | Email |
| `password` | Password |
| `password_confirmation` | Konfirmasi Password |
| `name` | Nama |
| `tps3r_name` | Nama TPS3R |
| `province_id` | Provinsi |
| `regency_id` | Kabupaten/Kota |
| `address` | Alamat |

If field not in mapping, displays raw field name.

## Files Created/Modified

### New Files
1. [lib/utils/errorHandler.ts](lib/utils/errorHandler.ts) - Error formatting utility

### Modified Files
1. [app/(auth)/login.tsx](app/(auth)/login.tsx) - Uses formatErrorMessage
2. [app/(auth)/register.tsx](app/(auth)/register.tsx) - Uses formatErrorMessage

## Benefits

✅ **Clear Communication**: User knows exactly what's wrong
✅ **Field Specific**: Shows which field has error
✅ **Multiple Errors**: Can display multiple field errors at once
✅ **Indonesian Labels**: User-friendly field names
✅ **Reusable**: Same logic for login, register, and future forms
✅ **Type Safe**: TypeScript support
✅ **Fallback**: Shows generic message if no specific errors

## Usage in Other Components

Can be used anywhere that handles API errors:

```typescript
import { formatErrorMessage } from '@/lib/utils/errorHandler';

mutation.mutate(data, {
  onError: (error) => {
    Alert.alert('Error Title', formatErrorMessage(error));
  }
});
```

## Testing

### Test Validation Errors
1. Try to register with existing email
2. **Verify**:
   - Alert title: "Registrasi Gagal"
   - Message includes: "Validation error"
   - Shows: "• Email: Email sudah terdaftar"

### Test Multiple Errors
1. Submit form with multiple invalid fields
2. **Verify**:
   - All errors listed with bullet points
   - Each error on new line
   - Field names in Indonesian

### Test Regular Errors
1. Trigger non-validation error (e.g., network error)
2. **Verify**:
   - Shows error message
   - No bullet points
   - Clear and concise

## Error Response Contract

API must return errors in this format:

```json
{
  "success": false,
  "message": "Main error message",
  "errors": {
    "field_name": ["error message 1", "error message 2"]
  }
}
```

If `errors` object not present, only `message` is displayed.

## Future Enhancements

Could be enhanced with:
- Color-coded alerts (red for errors)
- Inline field validation errors (instead of alert)
- Error icons/graphics
- Haptic feedback on error
- Auto-focus first error field
- Error sound
