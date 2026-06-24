export interface Product {
  id: number;
  name: string;
  price: number;
  created_at: string;
  updated_at: string;
  category_name: string;
}

export interface ProductResponse {
  data: Product[];
  nextCursor: string | null;
  hasMore: boolean;
  snapshot: string;
}

export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
}