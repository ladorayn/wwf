import { apiClient } from './client';
import type {
  ApiResponse,
  WasteCategory,
  WasteType,
  Unit,
  StoreWastePerCategoryRequest,
  StoreWasteBulkRequest,
  StoreWasteResponse,
  DashboardStats,
} from '../types/api';

/**
 * Get all active waste categories
 */
export const getWasteCategories = async (): Promise<WasteCategory[]> => {
  const { data } = await apiClient.get<ApiResponse<WasteCategory[]>>('/waste-input/categories');
  return data.data;
};

/**
 * Get all active waste types
 */
export const getWasteTypes = async (): Promise<WasteType[]> => {
  const { data } = await apiClient.get<ApiResponse<WasteType[]>>('/waste-input/types');
  return data.data;
};

/**
 * Get waste types by category ID
 */
export const getWasteTypesByCategory = async (categoryId: number): Promise<WasteType[]> => {
  const { data } = await apiClient.get<ApiResponse<WasteType[]>>(
    `/waste-input/types/category/${categoryId}`
  );
  return data.data;
};

/**
 * Get all active units
 */
export const getUnits = async (): Promise<Unit[]> => {
  const { data } = await apiClient.get<ApiResponse<Unit[]>>('/waste-input/units');
  return data.data;
};

/**
 * Store waste data per category
 */
export const storeWastePerCategory = async (
  payload: StoreWastePerCategoryRequest
): Promise<StoreWasteResponse> => {
  const formData = new FormData();
  formData.append('collection_date', payload.collection_date);
  payload.waste_items.forEach((item, index) => {
    formData.append(
      `waste_items[${index}][waste_category_id]`,
      item.waste_category_id.toString()
    );
    formData.append(`waste_items[${index}][waste_type_id]`, item.waste_type_id.toString());
    formData.append(`waste_items[${index}][weight]`, item.weight.toString());
    formData.append(`waste_items[${index}][unit_id]`, item.unit_id.toString());
  });

  if (payload.notes) {
    formData.append('notes', payload.notes);
  }

  if (payload.photo) {
    formData.append('photo', payload.photo as any);
  }

  const { data } = await apiClient.post<StoreWasteResponse>(
    '/waste-input/store-per-category',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return data;
};

/**
 * Store waste data in bulk
 */
export const storeWasteBulk = async (
  payload: StoreWasteBulkRequest
): Promise<StoreWasteResponse> => {
  const formData = new FormData();
  formData.append('collection_date', payload.collection_date);
  formData.append('total_weight', payload.total_weight.toString());
  formData.append('unit_id', payload.unit_id.toString());

  if (payload.notes) {
    formData.append('notes', payload.notes);
  }

  if (payload.photo) {
    formData.append('photo', payload.photo as any);
  }

  const { data } = await apiClient.post<StoreWasteResponse>(
    '/waste-input/store-bulk',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return data;
};

/**
 * Get dashboard statistics
 * Returns today, week, and total waste statistics
 */
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await apiClient.get<ApiResponse<DashboardStats>>('/waste-input/dashboard-stats');
  return data.data;
};
