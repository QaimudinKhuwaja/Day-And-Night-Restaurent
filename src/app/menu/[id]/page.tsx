"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiX, FiPlus, FiMinus, FiShoppingCart, FiArrowRight } from "react-icons/fi";
import { useCart } from "@/context/CartContext";

interface MenuItem {
  _id: string;
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image_url?: string | null;
  isPopular?: boolean;
  isVegetarian?: boolean;
  isAvailable?: boolean;
  preparationTime?: number;
  categoryName?: string;
}

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (params?.id) {
      fetchProduct(params.id as string);
    }
  }, [params.id]);

  const fetchProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/menu/items/${id}`);
      const data = await res.json();
      if (data.item) {
        // Convert database boolean values
        const convertedItem = {
          ...data.item,
          isPopular: data.item.is_popular === 1 || data.item.is_popular === true,
          isVegetarian: data.item.is_vegetarian === 1 || data.item.is_vegetarian === true,
          isAvailable: data.item.is_available === 1 || data.item.is_available === true,
        };
        setProduct(convertedItem);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      const isAvailable = Boolean(product.isAvailable);
      
      if (!isAvailable) {
        alert("Sorry, this item is currently unavailable");
        return;
      }
      
      addToCart(
        {
          id: product._id || product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          category: "",
          image: product.image_url || "",
          isPopular: Boolean(product.isPopular),
          isVegetarian: Boolean(product.isVegetarian),
        },
        quantity,
        notes
      );
      setAddedToCart(true);
      setTimeout(() => {
        setAddedToCart(false);
      }, 2000);
    }
  };

  const handleDirectOrder = () => {
    const isAvailable = Boolean(product?.isAvailable);
    
    if (!isAvailable) {
      alert("Sorry, this item is currently unavailable");
      return;
    }
    
    handleAddToCart();
    setTimeout(() => {
      router.push("/order");
    }, 500);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-8 text-center max-w-md">
          <p className="text-gray-600 mb-4">Product not found</p>
          <Link href="/menu" className="btn-primary inline-block">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8 relative animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-gray-100 p-2 rounded-full transition-colors shadow-lg"
          aria-label="Close"
        >
          <FiX className="w-6 h-6 text-gray-600" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="relative h-64 md:h-full bg-gray-100 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
                <span className="text-6xl font-bold text-gray-300">
                  {product.name.charAt(0)}
                </span>
              </div>
            )}
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isPopular && (
                <span className="bg-secondary-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  🌟 Popular
                </span>
              )}
              {product.isVegetarian && (
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  🥬 Veg
                </span>
              )}
              {!product.isAvailable && (
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  Unavailable
                </span>
              )}
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 md:p-8 flex flex-col">
            {/* Category */}
            {product.categoryName && (
              <p className="text-sm text-primary-600 font-medium mb-2">
                {product.categoryName}
              </p>
            )}

            {/* Title */}
            <h2 className="heading-2 text-gray-800 mb-3">{product.name}</h2>

            {/* Description */}
            <p className="text-gray-600 mb-4 flex-1">{product.description}</p>

            {/* Prep Time */}
            {product.preparationTime && (
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <FiShoppingCart className="w-4 h-4" />
                <span>Preparation time: {product.preparationTime} minutes</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-bold text-primary-600">
                Rs. {product.price}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                  disabled={quantity <= 1}
                >
                  <FiMinus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-lg">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Instructions (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., Less spicy, extra napkins..."
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              {(() => {
                // Convert database boolean value
                const isAvailable = Boolean(product.isAvailable);
                
                return (
                  <>
                    <button
                      onClick={handleDirectOrder}
                      disabled={!isAvailable}
                      className={`w-full btn-primary text-lg py-4 flex items-center justify-center gap-2 ${
                        !isAvailable ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <FiShoppingCart className="w-5 h-5" />
                      {isAvailable ? 'Order Now' : 'Unavailable'}
                    </button>

                    <button
                      onClick={handleAddToCart}
                      disabled={!isAvailable || addedToCart}
                      className={`w-full btn-outline text-lg py-4 flex items-center justify-center gap-2 ${
                        !isAvailable ? 'opacity-50 cursor-not-allowed' : ''
                      } ${addedToCart ? 'bg-green-100 border-green-500 text-green-700' : ''}`}
                    >
                      <FiPlus className="w-5 h-5" />
                      {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                    </button>

                    {addedToCart && (
                      <Link
                        href="/order"
                        className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>View Cart</span>
                        <FiArrowRight className="w-5 h-5" />
                      </Link>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
