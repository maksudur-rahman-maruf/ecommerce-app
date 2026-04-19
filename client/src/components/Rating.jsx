import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

export default function Rating({ value, numReviews, size = 16 }) {
  const stars = [1, 2, 3, 4, 5].map((s) => {
    if (value >= s) return <FaStar key={s} size={size} className="text-yellow-400" />;
    if (value >= s - 0.5) return <FaStarHalfAlt key={s} size={size} className="text-yellow-400" />;
    return <FiStar key={s} size={size} className="text-gray-300" />;
  });

  return (
    <div className="flex items-center gap-1">
      {stars}
      {numReviews !== undefined && (
        <span className="text-gray-500 text-sm ml-1">({numReviews})</span>
      )}
    </div>
  );
}
