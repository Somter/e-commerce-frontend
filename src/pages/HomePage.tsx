import { useProduct } from "@/features/products/hooks/useProducts";
import { ProductCard } from '@/features/products/components/ProductCard';

export const HomePage = () => {
    const { data: products, isLoading, error } = useProduct();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <>
            <div className="w-full max-w-[1240px] mx-auto px-4 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 gap-y-10">
                    {products?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </>
    )
}