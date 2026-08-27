import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/features/products/api/products.api.ts";

export const useProduct = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    })
}