export interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    oldPrice?: string;
    rating: number;
    reviewCount: number;
    stockQuantity: number;
    imageUrls: string[];
    sizes: string[];
    colors: string[];
    createdAt: string;
    updatedAt: string;
}