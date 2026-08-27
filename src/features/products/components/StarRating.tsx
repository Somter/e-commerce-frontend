import StarIcon from "@/assets/products/star.png";

interface StarRatingProps {
    rating: number;
    showRating?: boolean;
}

export const StarRating = ({ rating, showRating = false }: StarRatingProps) => {
    if (rating > 5 || rating < 0) {
        return null;
    }

    const fullStarsCount = Math.floor(rating);
    const hasFraction = !Number.isInteger(rating);

    return (
        <div className="flex gap-6 items-center">
            <div className="flex gap-1">
                {[...Array(fullStarsCount)].map((_, index) => (
                    <img className="w-[18px] h-[18px]" key={index} src={StarIcon} alt="Star" />
                ))}

                {hasFraction && fullStarsCount < 5 && (
                    <div className="w-[9px] h-[18px] overflow-hidden">
                        <img className="w-[18px] h-[18px] max-w-none" src={StarIcon} alt="Half Star" />
                    </div>
                )}
            </div>
            <div>
                {showRating && (
                    <>
                        <span className="font-medium">{rating}</span>
                        <span className="text-gray-500">/5</span>
                    </>
                )}
            </div>
        </div>

    );
}
