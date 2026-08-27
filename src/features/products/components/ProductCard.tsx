import { type Product } from "../types";
import { getImageUrl, calculateDiscountPercentage } from "@/lib/utils";
import { StarRating } from "./StarRating";
interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <div className="flex w-full flex-col gap-2 overflow-hidden">
            <img src={getImageUrl(product.imageUrls[0])} alt={product.name} />
            <h2 className="mt-4 text-xl font-bold truncate text-[var(--color-foreground)]">
                {product.name}
            </h2>
            <StarRating rating={product.rating} showRating={true} />
            <div className="flex gap-3 items-center">
                <p className="text-2xl font-bold">${product.price}</p>
                {product.oldPrice && Number(product.oldPrice) > Number(product.price) && (
                    <>
                        <p className="text-2xl font-bold text-gray-500 line-through">${product.oldPrice}</p>
                        <div className="bg-red-100 px-[14px] py-[6px] rounded-4xl">
                            <p className="text-red-600 text-xs">-{calculateDiscountPercentage(product.price, product.oldPrice)}%</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
};