import Link from "next/link";
import Hero from "@/components/Hero";
import DishCard from "@/components/DishCard";
import ReviewCard from "@/components/ReviewCard";
import { featuredDishes, testimonials, categories } from "@/data/menuData";
import { FiTruck, FiAward, FiClock, FiHeart } from "react-icons/fi";

export default function Home() {
  const features = [
    {
      icon: FiTruck,
      title: "Fast Delivery",
      description: "Quick delivery to your doorstep in Gambat",
    },
    {
      icon: FiAward,
      title: "Quality Food",
      description: "Fresh ingredients and premium quality",
    },
    {
      icon: FiClock,
      title: "Open Late",
      description: "Serving until 11 PM on weekdays, midnight on weekends",
    },
    {
      icon: FiHeart,
      title: "Made with Love",
      description: "Every dish prepared with care and passion",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">
              Why Choose Day & Night?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re committed to providing the best fast food experience in
              Gambat
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">
              Our Popular Dishes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Try our customer favorites, made with the finest ingredients
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredDishes.slice(0, 4).map((dish) => (
              <DishCard key={dish.id} dish={{
                ...dish,
                _id: dish.id.toString(),
                image_url: dish.image || null,
                isPopular: dish.isPopular || false,
                isVegetarian: dish.isVegetarian || false,
              } as any} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/menu" className="btn-secondary text-lg px-8">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">About Day & Night</h2>
              <p className="text-lg mb-6 opacity-90">
                Located in the heart of Gambat at Bhittai Chowk, Day and Night
                has been serving delicious fast food to our community for years.
                Our mission is to provide high-quality, tasty food at affordable
                prices.
              </p>
              <p className="text-lg mb-8 opacity-90">
                From our signature burgers to our mouth-watering pizzas, every
                dish is prepared fresh daily using the finest ingredients.
              </p>
              <Link href="/about" className="btn-outline text-white border-white hover:bg-white hover:text-primary-600">
                Learn More About Us
              </Link>
            </div>
            <div className="bg-white/20 rounded-xl h-80 flex items-center justify-center">
              <span className="text-white text-lg">Restaurant Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don&apos;t just take our word for it - hear from our satisfied
              customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <ReviewCard
                key={testimonial.id}
                name={testimonial.name}
                comment={testimonial.comment}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 mb-6">Ready to Order?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get your favorite fast food delivered to your doorstep in Gambat.
            Order now and experience the taste of Day & Night!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/order" className="btn-primary text-lg px-8">
              Order Online
            </Link>
            <Link href="/contact" className="btn-outline text-white border-white hover:bg-white hover:text-gray-900 text-lg px-8">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
