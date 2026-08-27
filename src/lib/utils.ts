export const getImageUrl = (path: string) => {

    if (!path) return '';

    if (path.startsWith('http')) return path;

    return `${import.meta.env.VITE_STATIC_URL}${path}`;
}

export const calculateDiscountPercentage = (price: string, oldPrice: string): number => {
    const newPrice = Number(price);
    const newOldPrice = Number(oldPrice);

    if (newOldPrice < newPrice) return 0

    return Math.floor(((newOldPrice - newPrice) / newOldPrice) * 100);
}