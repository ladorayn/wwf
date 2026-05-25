# Bug Fix: Regions API Response Structure

## Problem

Error di halaman register: `TypeError: provinces?.map is not a function (it is undefined)`

Sama seperti bug login, API regions mengembalikan struktur yang berbeda dengan yang diharapkan kode.

### Response API yang Sebenarnya
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "code": "11",
      "name": "ACEH"
    },
    // ... more provinces
  ]
}
```

### Response yang Diharapkan Kode (Salah)
```json
[
  {
    "id": "1",
    "name": "ACEH"
  }
]
```

## Root Cause

1. **Data tidak di-extract**: Kode mengakses `response.data` tetapi seharusnya `response.data.data`
2. **Tipe salah**: Province ID adalah `number` bukan `string`
3. **Field missing**: Ada field `code` yang tidak didefinisikan di tipe

## Solution

### 1. Update Type Definitions ([lib/types/api.ts](lib/types/api.ts))

**Before:**
```typescript
export interface Province {
  id: string;
  name: string;
}

export interface Regency {
  id: string;
  province_id: string;
  name: string;
}
```

**After:**
```typescript
export interface Province {
  id: number;        // Changed from string
  code: string;      // Added
  name: string;
}

export interface Regency {
  id: number;        // Changed from string
  code: string;      // Added
  province_id: number; // Changed from string
  name: string;
}

// Generic API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
```

### 2. Update Regions API Service ([lib/api/regions.ts](lib/api/regions.ts))

**Before:**
```typescript
getProvinces: async (): Promise<Province[]> => {
  const response = await apiClient.get<Province[]>('/regions/provinces');
  return response.data; // ❌ Wrong - returns { success, data }
}

getRegencies: async (provinceId: string): Promise<Regency[]> => {
  const response = await apiClient.get<Regency[]>('/regions/regencies', {
    params: { province_id: provinceId },
  });
  return response.data; // ❌ Wrong
}
```

**After:**
```typescript
getProvinces: async (): Promise<Province[]> => {
  const response = await apiClient.get<ApiResponse<Province[]>>('/regions/provinces');
  return response.data.data; // ✅ Correct - extracts array from data.data
}

getRegencies: async (provinceId: string | number): Promise<Regency[]> => {
  const response = await apiClient.get<ApiResponse<Regency[]>>('/regions/regencies', {
    params: { province_id: provinceId },
  });
  return response.data.data; // ✅ Correct
}
```

### 3. Update Register Request Type ([lib/types/api.ts](lib/types/api.ts))

```typescript
export interface RegisterRequest {
  // ...
  province_id: string | number; // Accept both
  regency_id: string | number;  // Accept both
  // ...
}
```

## Flow After Fix

```
GET /regions/provinces
  ↓
Returns:
{
  "success": true,
  "data": [
    { "id": 1, "code": "11", "name": "ACEH" },
    { "id": 12, "code": "32", "name": "JAWA BARAT" }
  ]
}
  ↓
regionsApi.getProvinces() extracts response.data.data
  ↓
Returns: [
  { id: 1, code: "11", name: "ACEH" },
  { id: 12, code: "32", name: "JAWA BARAT" }
] ✅
  ↓
provinces?.map() works! ✅
  ↓
Dropdown renders correctly ✅
```

## Files Modified

1. [lib/types/api.ts](lib/types/api.ts) - Updated `Province`, `Regency`, `RegisterRequest` types, added `ApiResponse<T>`
2. [lib/api/regions.ts](lib/api/regions.ts) - Fixed data extraction from API response

## Testing

### Test Province Dropdown
1. Open register screen
2. **Expected**: Province dropdown loads with all provinces
3. **Verify**:
   - No error "provinces?.map is not a function"
   - Dropdown shows list of provinces
   - Can select a province

### Test Regency Dropdown
1. Select a province
2. **Expected**: Regency dropdown loads with regencies for that province
3. **Verify**:
   - Regencies load correctly
   - Only regencies for selected province shown
   - Can select a regency

## API Contract

Both regions endpoints return:

```typescript
{
  success: boolean;
  data: Array<{
    id: number;
    code: string;
    name: string;
    // regency also has:
    province_id?: number;
  }>
}
```

## Generic Solution

Created `ApiResponse<T>` generic type for all API responses that follow the pattern:
```typescript
{ success: boolean, data: T }
```

This can be reused for other endpoints that follow the same pattern.
