import { apiClient } from './client';
import { Province, Regency, ApiResponse } from '@/lib/types/api';

export const regionsApi = {
  // Get all provinces
  getProvinces: async (): Promise<Province[]> => {
    const response = await apiClient.get<ApiResponse<Province[]>>('/regions/provinces');
    return response.data.data;
  },

  // Get regencies by province
  getRegencies: async (provinceId: string | number): Promise<Regency[]> => {
    const response = await apiClient.get<ApiResponse<Regency[]>>('/regions/regencies', {
      params: { province_id: provinceId },
    });
    return response.data.data;
  },
};
