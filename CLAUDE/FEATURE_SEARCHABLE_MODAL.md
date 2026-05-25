# Feature: Searchable Modal for Province & Regency Selection

## Overview

Replaced native Picker component with a custom SearchableModal bottom sheet that includes search functionality for better UX when selecting provinces and regencies.

## Problem with Native Picker

**Before:**
```tsx
<Picker selectedValue={provinceId} onValueChange={setProvinceId}>
  <Picker.Item value="" label="Pilih Provinsi" />
  {provinces?.map(p => <Picker.Item value={p.id} label={p.name} />)}
</Picker>
```

**Issues:**
- ❌ Hard to find specific province in long list (38 provinces)
- ❌ No search functionality
- ❌ Poor UX on different platforms (iOS/Android look different)
- ❌ Scrolling through long lists is tedious
- ❌ No visual feedback for selected item

## Solution: SearchableModal Component

### Features

✅ **Bottom Sheet Design** - Slides up from bottom (80% screen height)
✅ **Search Bar** - Real-time filtering as you type
✅ **Loading State** - Shows spinner while fetching data
✅ **Empty State** - Shows icon + message when no results
✅ **Selected Item** - Highlighted with checkmark
✅ **Smooth Animation** - Slide animation on open/close
✅ **Keyboard Handling** - Dismisses on close
✅ **Generic/Reusable** - Works with any data type
✅ **Type Safe** - Full TypeScript support

## Component Structure

### SearchableModal.tsx

A reusable generic component that accepts any data type:

```typescript
interface SearchableModalProps<T> {
  visible: boolean;              // Show/hide modal
  title: string;                 // Modal title
  data: T[] | undefined;         // Array of items
  isLoading?: boolean;           // Loading state
  searchPlaceholder?: string;    // Search input placeholder
  onClose: () => void;           // Close handler
  onSelect: (item: T) => void;   // Select handler
  renderItem: (item: T) => string;  // How to display item
  getKey: (item: T) => string | number; // Unique key
  selectedValue?: string | number;   // Currently selected
}
```

### UI Components

1. **Overlay** - Semi-transparent black background
2. **Modal Container** - White rounded top corners
3. **Header** - Title + close button
4. **Search Bar** - Icon + input + clear button
5. **List** - FlatList with separator
6. **Loading** - Centered spinner + text
7. **Empty State** - Icon + "no results" message

## Usage in Register Screen

### Before (Picker)

```tsx
<Picker
  selectedValue={provinceId}
  onValueChange={(value) => setProvinceId(value)}>
  <Picker.Item value="" label="Pilih Provinsi" />
  {provinces?.map(p => <Picker.Item ... />)}
</Picker>
```

### After (SearchableModal)

```tsx
// 1. State
const [provinceId, setProvinceId] = useState<number | ''>('');
const [provinceName, setProvinceName] = useState('');
const [showProvinceModal, setShowProvinceModal] = useState(false);

// 2. Trigger
<TouchableOpacity onPress={() => setShowProvinceModal(true)}>
  <Text>{provinceName || 'Pilih Provinsi'}</Text>
  <Icon name="chevron-down" />
</TouchableOpacity>

// 3. Modal
<SearchableModal
  visible={showProvinceModal}
  title="Pilih Provinsi"
  data={provinces}
  isLoading={provincesLoading}
  searchPlaceholder="Cari provinsi..."
  onClose={() => setShowProvinceModal(false)}
  onSelect={(province) => {
    setProvinceId(province.id);
    setProvinceName(province.name);
    setRegencyId('');      // Reset dependent field
    setRegencyName('');
  }}
  renderItem={(p) => p.name}
  getKey={(p) => p.id}
  selectedValue={provinceId}
/>
```

## User Flow

### Selecting Province

```
User taps "Pilih Provinsi" field
  ↓
Modal slides up from bottom ✨
  ↓
Shows search bar + list of 38 provinces
  ↓
User types "jawa" in search
  ↓
List filters to:
  - JAWA BARAT
  - JAWA TENGAH
  - JAWA TIMUR
  ↓
User taps "JAWA BARAT"
  ↓
Province selected (green background + checkmark) ✅
  ↓
Modal closes ✨
  ↓
Field shows "JAWA BARAT"
  ↓
Regency field becomes enabled
```

### Selecting Regency

```
User taps "Pilih Kabupaten/Kota" field
  ↓
If no province selected:
  Alert: "Pilih provinsi terlebih dahulu" ⚠️
  ↓
If province selected:
  Modal slides up
  ↓
  Shows regencies for selected province
  ↓
  User searches/selects regency
  ↓
  Modal closes, field updates ✅
```

## Technical Details

### State Management

```typescript
// Province
const [provinceId, setProvinceId] = useState<number | ''>('');
const [provinceName, setProvinceName] = useState('');
const [showProvinceModal, setShowProvinceModal] = useState(false);

// Regency
const [regencyId, setRegencyId] = useState<number | ''>('');
const [regencyName, setRegencyName] = useState('');
const [showRegencyModal, setShowRegencyModal] = useState(false);
```

**Why separate name state?**
- Need to display name in field
- API only accepts ID
- Name for display, ID for submission

### Search Logic

```typescript
const filteredData = data?.filter((item) =>
  renderItem(item).toLowerCase().includes(searchQuery.toLowerCase())
);
```

- Case-insensitive
- Searches in rendered text
- Real-time filtering

### Dependency Handling

When province changes:
```typescript
onSelect={(province) => {
  setProvinceId(province.id);
  setProvinceName(province.name);
  setRegencyId('');        // Reset dependent
  setRegencyName('');      // Reset dependent
}}
```

## Files Created/Modified

### New Files
1. [components/SearchableModal.tsx](components/SearchableModal.tsx) - Reusable modal component

### Modified Files
1. [app/(auth)/register.tsx](app/(auth)/register.tsx) - Replaced Picker with SearchableModal

## Styling

- **Colors**: Uses project color palette (Colors.green, Colors.gray, etc.)
- **Fonts**: Uses Poppins font family
- **Icons**: FontAwesome via Icon component
- **Rounded corners**: 20px top, 12px items
- **Safe area**: Uses SafeAreaView for iOS notch
- **Separators**: 1px gray lines between items

## Accessibility

✅ **Touch targets**: 48px minimum (padding 16px)
✅ **Contrast**: Black text on white, green on light green
✅ **Feedback**: Visual (checkmark) + color (green)
✅ **Disabled state**: Opacity 0.5, alert on tap
✅ **Close options**: X button, backdrop tap, back button

## Performance

✅ **FlatList**: Virtualized list for large datasets
✅ **Memoization**: Search filter only runs when needed
✅ **Loading state**: Shows while fetching from API
✅ **Lazy loading**: Regencies only load when province selected

## Reusability

The SearchableModal can be reused for other selections:

```typescript
// Example: Vehicle selection
<SearchableModal
  visible={showVehicleModal}
  title="Pilih Kendaraan"
  data={vehicles}
  onSelect={(vehicle) => setVehicle(vehicle)}
  renderItem={(v) => `${v.brand} ${v.model}`}
  getKey={(v) => v.id}
/>

// Example: Category selection
<SearchableModal
  visible={showCategoryModal}
  title="Pilih Kategori"
  data={categories}
  onSelect={(cat) => setCategory(cat)}
  renderItem={(c) => c.name}
  getKey={(c) => c.id}
/>
```

## Testing Checklist

### Province Selection
- [x] Open register screen
- [x] Tap "Pilih Provinsi"
- [x] Modal slides up
- [x] See all 38 provinces
- [x] Type "jawa" in search
- [x] See only Java provinces
- [x] Clear search (X button)
- [x] Select "JAWA BARAT"
- [x] See checkmark on selected
- [x] Modal closes
- [x] Field shows "JAWA BARAT"
- [x] Regency field enabled

### Regency Selection
- [x] Tap "Pilih Kabupaten/Kota" (without province)
- [x] See alert "Pilih provinsi terlebih dahulu"
- [x] Select province first
- [x] Tap "Pilih Kabupaten/Kota"
- [x] Modal shows regencies for province
- [x] Search works
- [x] Select regency
- [x] Field updates

### Edge Cases
- [x] Empty search results show empty state
- [x] Loading state shows spinner
- [x] Can close modal without selecting
- [x] Previous selection highlighted
- [x] Province change resets regency

## UX Improvements

**Before**: 5-10 scrolls to find province
**After**: 1-3 characters typed to find province

**Before**: Can't see what's selected in Picker
**After**: Visual checkmark + green highlight

**Before**: Different on iOS/Android
**After**: Consistent across platforms

**Before**: Hard to use for 100+ regencies
**After**: Easy search even for large lists
