
export interface Product {
  id: number;
  name: string;
  price: number;
  category_name: string;
  created_at: Date;
  updated_at: Date;
}


export interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
}

