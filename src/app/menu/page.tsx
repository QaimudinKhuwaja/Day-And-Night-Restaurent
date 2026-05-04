"use client";

import { useEffect, useState } from "react";
import DishCard from "@/components/DishCard";
import CategoryFilter from "@/components/CategoryFilter";
import { FiSearch } from "react-icons/fi";

interface MenuItem {
  _id: string;
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  categoryId?: string;
  categoryName?: string;
  image_url?: string | null;
  isPopular?: boolean | number;
  isVegetarian?: boolean | number;
  isAvailable?: boolean | number;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchMenuItems();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/menu/categories");
      const data = await res.json();
      setCategories(data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchMenuItems = async (categoryId?: string) => {
    setLoading(true);
    try {
      const url = categoryId
        ? `/api/menu/items?category=${categoryId}`
        : "/api/menu/items";
      const res = await fetch(url);
      const data = await res.json();
      setMenuItems(data.items);
    } catch (error) {
      console.error("Error fetching menu items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (category === "All") {
      fetchMenuItems();
    } else {
      const cat = categories.find((c) => c.name === category);
      if (cat) {
        fetchMenuItems(cat._id);
      }
    }
  };

  // Filter items based on search query
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const allCategories = ["All", ...categories.map((c) => c.name)];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-secondary-500/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="heading-1 text-white mb-4">Our Menu</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Explore our delicious selection of fast food favorites
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-xl mx-auto">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for burgers, pizza, fries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-lg"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <CategoryFilter
            categories={allCategories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />

          {/* Search Results Info */}
          {searchQuery && (
            <div className="mb-6 text-center">
              <p className="text-gray-600">
                Search results for &quot;<span className="font-bold text-primary-600">{searchQuery}</span>&quot;:
                <span className="font-bold text-primary-600 ml-2">{filteredItems.length} items found</span>
              </p>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="text-gray-600 mt-4">Loading menu...</p>
            </div>
          ) : (
            <>
              {/* Items Count */}
              <div className="mb-8 text-center">
                {!searchQuery && (
                  <p className="text-gray-600">
                    Showing{" "}
                    <span className="font-bold text-primary-600">
                      {menuItems.length}
                    </span>{" "}
                    items in{" "}
                    <span className="font-bold text-primary-600">
                      {activeCategory}
                    </span>
                  </p>
                )}
              </div>

              {/* Menu Grid */}
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredItems.map((dish) => (
                    <DishCard key={dish._id} dish={{
                      ...dish,
                      isPopular: Boolean(dish.isPopular),
                      isVegetarian: Boolean(dish.isVegetarian),
                      isAvailable: Boolean(dish.isAvailable),
                    } as any} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <FiSearch className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500 text-lg mb-2">
                    No items found matching &quot;{searchQuery}&quot;
                  </p>
                  <p className="text-gray-400 text-sm">
                    Try searching for something else or browse all categories
                  </p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="btn-primary mt-4"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 text-gray-800 mb-4">Ready to Order?</h2>
          <p className="text-gray-600 mb-8">
            Craving something delicious? Order now and get your favorite dishes
            delivered to your doorstep!
          </p>
          <a href="/order" className="btn-primary text-lg px-8 inline-block">
            Order Now
          </a>
        </div>
      </section>
    </>
  );
}
