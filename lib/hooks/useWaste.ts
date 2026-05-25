import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getWasteCategories,
  getWasteTypes,
  getWasteTypesByCategory,
  getUnits,
  storeWastePerCategory,
  storeWasteBulk,
  getDashboardStats,
} from '../api/waste';
import type {
  StoreWastePerCategoryRequest,
  StoreWasteBulkRequest,
  StoreWasteResponse,
} from '../types/api';

/**
 * Hook to fetch all waste categories
 */
export const useWasteCategories = () => {
  return useQuery({
    queryKey: ['wasteCategories'],
    queryFn: getWasteCategories,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

/**
 * Hook to fetch all waste types
 */
export const useWasteTypes = () => {
  return useQuery({
    queryKey: ['wasteTypes'],
    queryFn: getWasteTypes,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

/**
 * Hook to fetch waste types by category
 */
export const useWasteTypesByCategory = (categoryId?: number) => {
  return useQuery({
    queryKey: ['wasteTypes', categoryId],
    queryFn: () => getWasteTypesByCategory(categoryId!),
    enabled: !!categoryId,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

/**
 * Hook to fetch all units
 */
export const useUnits = () => {
  return useQuery({
    queryKey: ['units'],
    queryFn: getUnits,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

/**
 * Hook to submit waste data per category
 */
export const useStoreWastePerCategory = () => {
  const queryClient = useQueryClient();

  return useMutation<StoreWasteResponse, Error, StoreWastePerCategoryRequest>({
    mutationFn: storeWastePerCategory,
    onSuccess: () => {
      // Invalidate relevant queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['wasteHistory'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
    },
  });
};

/**
 * Hook to submit waste data in bulk
 */
export const useStoreWasteBulk = () => {
  const queryClient = useQueryClient();

  return useMutation<StoreWasteResponse, Error, StoreWasteBulkRequest>({
    mutationFn: storeWasteBulk,
    onSuccess: () => {
      // Invalidate relevant queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['wasteHistory'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
    },
  });
};

/**
 * Hook to fetch dashboard statistics
 * Returns today, week, and total waste statistics
 */
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: getDashboardStats,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
