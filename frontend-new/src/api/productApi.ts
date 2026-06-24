import type {
  ApiResponse,
  ProductResponse,
} from "../types/product.type";
import { api } from "./axiosInstance";

interface ProductParams {
  cursor?: string;
  snapshot?: string;
  category?: number;
}

export const getProducts = async (
  params: ProductParams
): Promise<ProductResponse> => {
  const response =
    await api.get<ApiResponse<ProductResponse>>(
      "/products",
      {
        params,
      }
    );

  return response.data.data;
};