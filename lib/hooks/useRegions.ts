import { useQuery } from '@tanstack/react-query';
import { regionsApi } from '@/lib/api/regions';

export function useProvinces() {
  return useQuery({
    queryKey: ['provinces'],
    queryFn: () => regionsApi.getProvinces(),
  });
}

export function useRegencies(provinceId: string | undefined) {
  return useQuery({
    queryKey: ['regencies', provinceId],
    queryFn: () => regionsApi.getRegencies(provinceId!),
    enabled: !!provinceId,
  });
}
