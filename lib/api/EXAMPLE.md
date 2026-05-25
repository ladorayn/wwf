# Adding New API Endpoints

This guide shows how to add new API endpoints to your app.

## Steps

### 1. Define Types

Add type definitions to `lib/types/api.ts`:

```typescript
// Example: Daily waste entry
export interface WasteEntry {
  id: number;
  date: string;
  organic_waste: number;
  inorganic_waste: number;
  total_weight: number;
  vehicle_id: number;
  created_at: string;
}

export interface CreateWasteEntryRequest {
  date: string;
  organic_waste: number;
  inorganic_waste: number;
  vehicle_id: number;
}
```

### 2. Create API Service

Create a new file in `lib/api/` (e.g., `waste.ts`):

```typescript
import { apiClient } from './client';
import { WasteEntry, CreateWasteEntryRequest } from '@/lib/types/api';

export const wasteApi = {
  // Get all waste entries
  getWasteEntries: async (): Promise<WasteEntry[]> => {
    const response = await apiClient.get<WasteEntry[]>('/waste-entries');
    return response.data;
  },

  // Get waste entry by ID
  getWasteEntry: async (id: number): Promise<WasteEntry> => {
    const response = await apiClient.get<WasteEntry>(`/waste-entries/${id}`);
    return response.data;
  },

  // Create waste entry
  createWasteEntry: async (data: CreateWasteEntryRequest): Promise<WasteEntry> => {
    const response = await apiClient.post<WasteEntry>('/waste-entries', data);
    return response.data;
  },

  // Update waste entry
  updateWasteEntry: async (id: number, data: Partial<CreateWasteEntryRequest>): Promise<WasteEntry> => {
    const response = await apiClient.put<WasteEntry>(`/waste-entries/${id}`, data);
    return response.data;
  },

  // Delete waste entry
  deleteWasteEntry: async (id: number): Promise<void> => {
    await apiClient.delete(`/waste-entries/${id}`);
  },
};
```

### 3. Export from Index

Add to `lib/api/index.ts`:

```typescript
export * from './waste';
```

### 4. Create React Query Hooks

Create `lib/hooks/useWaste.ts`:

```typescript
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { wasteApi } from '@/lib/api/waste';
import { CreateWasteEntryRequest } from '@/lib/types/api';

// Get all waste entries
export function useWasteEntries() {
  return useQuery({
    queryKey: ['waste-entries'],
    queryFn: () => wasteApi.getWasteEntries(),
  });
}

// Get single waste entry
export function useWasteEntry(id: number) {
  return useQuery({
    queryKey: ['waste-entry', id],
    queryFn: () => wasteApi.getWasteEntry(id),
    enabled: !!id,
  });
}

// Create waste entry
export function useCreateWasteEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateWasteEntryRequest) => wasteApi.createWasteEntry(data),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['waste-entries'] });
    },
  });
}

// Update waste entry
export function useUpdateWasteEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateWasteEntryRequest> }) =>
      wasteApi.updateWasteEntry(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['waste-entries'] });
      queryClient.invalidateQueries({ queryKey: ['waste-entry', variables.id] });
    },
  });
}

// Delete waste entry
export function useDeleteWasteEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => wasteApi.deleteWasteEntry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waste-entries'] });
    },
  });
}
```

### 5. Use in Components

```typescript
import { useWasteEntries, useCreateWasteEntry } from '@/lib/hooks/useWaste';
import { Alert } from 'react-native';

export default function WasteEntryScreen() {
  const { data: entries, isLoading } = useWasteEntries();
  const createMutation = useCreateWasteEntry();

  const handleCreate = () => {
    createMutation.mutate(
      {
        date: '2025-01-01',
        organic_waste: 100,
        inorganic_waste: 50,
        vehicle_id: 1,
      },
      {
        onSuccess: () => {
          Alert.alert('Success', 'Waste entry created');
        },
        onError: (error: any) => {
          Alert.alert('Error', error.response?.data?.message || 'Failed to create');
        },
      }
    );
  };

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View>
      {entries?.map((entry) => (
        <Text key={entry.id}>{entry.total_weight} kg</Text>
      ))}
      <Button title="Create Entry" onPress={handleCreate} />
    </View>
  );
}
```

## Query Keys Best Practices

Use consistent query key patterns:

- List: `['resource-name']` - e.g., `['waste-entries']`
- Detail: `['resource-name', id]` - e.g., `['waste-entry', 1]`
- Filtered: `['resource-name', filters]` - e.g., `['waste-entries', { date: '2025-01-01' }]`

## Invalidating Queries

After mutations, invalidate related queries:

```typescript
// Invalidate specific query
queryClient.invalidateQueries({ queryKey: ['waste-entries'] });

// Invalidate multiple queries
queryClient.invalidateQueries({ queryKey: ['waste'] }); // Matches all 'waste-*' queries

// Refetch specific query
queryClient.refetchQueries({ queryKey: ['waste-entries'] });
```

## Error Handling

Always handle errors in components:

```typescript
mutation.mutate(data, {
  onError: (error: any) => {
    const message = error.response?.data?.message || 'Something went wrong';
    const errors = error.response?.data?.errors; // Validation errors

    Alert.alert('Error', message);
  },
});
```

## Loading States

Use mutation states for UI feedback:

```typescript
const mutation = useCreateWasteEntry();

<Button
  title={mutation.isPending ? 'Creating...' : 'Create'}
  disabled={mutation.isPending}
  onPress={handleCreate}
/>
```
