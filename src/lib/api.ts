import api from "./axios";
import { Product } from "./types";

export const getProducts = async (params?: {
  limit?: number;
  sort?: "asc" | "desc";
}): Promise<Product[]> => {
  const res = await api.get("/products", { params });
  return res.data;
};

export const getCategories = async (): Promise<string[]> => {
  const res = await api.get("/products/categories");
  return res.data;
};

export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  const res = await api.get(`/products/category/${category}`);
  return res.data;
};
