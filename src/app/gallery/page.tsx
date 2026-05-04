"use client";

import { useState } from "react";
import { FiX, FiZoomIn } from "react-icons/fi";

interface GalleryImage {
  id: number;
  title: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  { id: 1, title: "Classic Beef Burger", category: "Food" },
  { id: 2, title: "Chicken Zinger", category: "Food" },
  { id: 3, title: "Pepperoni Pizza", category: "Food" },
  { id: 4, title: "Loaded Fries", category: "Food" },
  { id: 5, title: "Chocolate Shake", category: "Beverages" },
  { id: 6, title: "Restaurant Interior", category: "Interior" },
  { id: 7, title: "Dining Area", category: "Interior" },
  { id: 8, title: "Kitchen", category: "Interior" },
  { id: 9, title: "Counter", category: "Interior" },
  { id: 10, title: "Our Team", category: "Events" },
  { id: 11, title: "Customer Event", category: "Events" },
  { id: 12, title: "Special Promotion", category: "Events" },
];

const categories = ["All", "Food", "Beverages", "Interior", "Events"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-secondary-500/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="heading-1 text-white mb-4">Gallery</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Explore our delicious dishes and restaurant ambiance
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary-600 text-white shadow-lg transform scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Images Count */}
          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing{" "}
              <span className="font-bold text-primary-600">
                {filteredImages.length}
              </span>{" "}
              images
            </p>
          </div>

          {/* Gallery Grid */}
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  onClick={() => setSelectedImage(image)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                    {/* Image Placeholder */}
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-gray-400 text-sm">Image</span>
                    </div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <FiZoomIn className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <h3 className="font-medium text-gray-800">{image.title}</h3>
                    <p className="text-sm text-gray-500">{image.category}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            aria-label="Close modal"
          >
            <FiX className="w-8 h-8" />
          </button>
          <div
            className="max-w-4xl max-h-[80vh] bg-gray-800 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gray-700 flex items-center justify-center">
              <span className="text-gray-400">
                Full size image: {selectedImage.title}
              </span>
            </div>
            <div className="p-4 bg-gray-800">
              <h3 className="text-white font-bold text-lg">{selectedImage.title}</h3>
              <p className="text-gray-400 text-sm">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 text-gray-800 mb-4">Visit Us Today!</h2>
          <p className="text-gray-600 mb-8">
            Come experience our delicious food and welcoming atmosphere at Day &
            Night, Gambat.
          </p>
          <a href="/contact" className="btn-primary text-lg px-8 inline-block">
            Get Directions
          </a>
        </div>
      </section>
    </>
  );
}
