import type { Category } from "../types/category.type";
import { api } from "./axiosInstance";

export const getCategories = async (): Promise<
  Category[]
> => {
  const response =
    await api.get("/categories");

  return response.data.data;
};