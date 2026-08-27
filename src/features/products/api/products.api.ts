import { api } from "@/lib/api";
import { type Product } from "@/features/products/types/index.ts";

export const getProducts = async (): Promise<Product[]> => {
    const products = await api.get<Product[]>("/products");
    return products.data;
}