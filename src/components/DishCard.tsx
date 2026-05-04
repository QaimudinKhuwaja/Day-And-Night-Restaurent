"use client";

import { useRouter } from "next/navigation";
import { FiPlus } from "react-icons/fi";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface MenuItem {
  _id: string;
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string | null;
  images?: string[];
  isPopular?: boolean;
  isVegetarian?: boolean;
  isAvailable?: boolean;
}

interface DishCardProps {
  dish: MenuItem;
}

const DishCard = ({ dish }: DishCardProps) => {
  const router = useRouter();
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(
      {
        id: dish._id || dish.id,
        name: dish.name,
        description: dish.description,
        price: dish.price,
        category: "",
        image: dish.image_url || "",
        isPopular: Boolean(dish.isPopular),
        isVegetarian: Boolean(dish.isVegetarian),
      },
      1
    );
  };

  const handleClick = () => {
    router.push(`/menu/${dish._id || dish.id}`);
  };

  // Use image_url if available, otherwise show placeholder
  const imageUrl = dish.image_url || null;
  
  // Convert database boolean values
  const isPopular = Boolean(dish.isPopular);
  const isVegetarian = Boolean(dish.isVegetarian);

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={dish.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
            <span className="text-gray-400 text-sm text-center px-4">
              {dish.name.charAt(0)}
            </span>
          </div>
        )}
        {isPopular && (
          <span className="absolute top-3 left-3 bg-secondary-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            Popular
          </span>
        )}
        {isVegetarian && (
          <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            Veg
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-bold text-lg text-gray-800 group-hover:text-primary-600 transition-colors duration-300">
            {dish.name}
          </h3>
          <span className="text-primary-600 font-bold text-lg">
            Rs. {dish.price}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {dish.description}
        </p>
        <button
          onClick={handleAddToCart}
          className="w-full btn-primary flex items-center justify-center space-x-2 py-2"
        >
          <FiPlus className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default DishCard;
