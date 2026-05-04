import { FiStar } from "react-icons/fi";

interface ReviewCardProps {
  name: string;
  comment: string;
  rating: number;
  image?: string;
}

const ReviewCard = ({ name, comment, rating, image }: ReviewCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
      {/* Rating Stars */}
      <div className="flex mb-4">
        {[...Array(5)].map((_, index) => (
          <FiStar
            key={index}
            className={`w-5 h-5 ${
              index < rating
                ? "text-secondary-500 fill-secondary-500"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-gray-600 mb-4 italic">&quot;{comment}&quot;</p>

      {/* Author */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-gray-400 text-sm">Img</span>
        </div>
        <div>
          <p className="font-bold text-gray-800">{name}</p>
          <p className="text-sm text-gray-500">Happy Customer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
