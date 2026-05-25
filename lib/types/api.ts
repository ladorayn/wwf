// API Types
export interface User {
  id: number;
  name: string;
  email: string;
  user_type?: string;
  is_active?: boolean;
  tps3r_name?: string;
  province_id?: string;
  regency_id?: string;
  address?: string;
  role?: {
    id: number;
    name: string;
  };
  created_at?: string;
  updated_at?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  tps3r_name: string;
  province_id: string | number;
  regency_id: string | number;
  address: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token?: string; // Optional because user needs admin verification first
  };
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface Province {
  id: number;
  code: string;
  name: string;
}

export interface Regency {
  id: number;
  code: string;
  province_id: number;
  name: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Waste Input Types
export interface WasteCategory {
  id: number;
  name: string;
  description?: string;
}

export interface WasteType {
  id: number;
  waste_category_id: number;
  name: string;
  description?: string;
  category?: WasteCategory;
}

export interface Unit {
  id: number;
  name: string;
  symbol: string;
  type: string;
  description?: string;
}

export interface WasteItem {
  waste_category_id: number;
  waste_type_id: number;
  weight: number;
  unit_id: number;
}

export interface StoreWastePerCategoryRequest {
  collection_date: string; // YYYY-MM-DD
  waste_items: WasteItem[];
  notes?: string;
  photo?: File | string;
}

export interface StoreWasteBulkRequest {
  collection_date: string; // YYYY-MM-DD
  total_weight: number;
  unit_id: number;
  notes?: string;
  photo?: File | string;
}

export interface StoreWasteResponse {
  success: boolean;
  message: string;
  data: {
    total_items?: number;
    total_weight: number;
    collection_date: string;
    photo_url?: string;
  };
}

// Dashboard Stats Types
export interface DashboardStats {
  today_count: number;
  today_weight: number;
  week_count: number;
  week_weight: number;
  total_count: number;
  total_weight: number;
  total_weight_formatted: string;
}

// User Profile Types (for /auth/me)
export interface TPS3RAccount {
  id: number;
  account_name: string;
  account_number: string;
  address: string;
  phone: string;
  is_active: boolean;
}

export interface TPS3RLocation {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  is_active: boolean;
}

export interface TPS3RData {
  account: TPS3RAccount;
  location: TPS3RLocation | null;
}

export interface UserProfile extends User {
  tps3r?: TPS3RData | null;
}
