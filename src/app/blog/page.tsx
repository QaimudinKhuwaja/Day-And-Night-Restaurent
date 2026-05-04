import Link from "next/link";
import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Secret Behind Our Famous Chicken Zinger Burger",
    excerpt:
      "Discover the special marinade and cooking technique that makes our Chicken Zinger the best in Gambat.",
    category: "Recipe",
    date: "March 25, 2024",
    readTime: "5 min read",
    image: "/images/blog/zinger-secret.jpg",
  },
  {
    id: 2,
    title: "New Menu Alert: Introducing Our Gourmet Pizza Collection",
    excerpt:
      "We've expanded our menu with 5 new artisanal pizzas. Get a sneak peek at these delicious additions.",
    category: "Announcement",
    date: "March 20, 2024",
    readTime: "3 min read",
    image: "/images/blog/new-pizza.jpg",
  },
  {
    id: 3,
    title: "Weekend Special: Buy One Get One Free on All Burgers",
    excerpt:
      "This weekend only! Bring a friend and enjoy BOGO on our entire burger menu. Terms and conditions apply.",
    category: "Promotion",
    date: "March 18, 2024",
    readTime: "2 min read",
    image: "/images/blog/bogo-promo.jpg",
  },
  {
    id: 4,
    title: "How We Source the Freshest Ingredients in Gambat",
    excerpt:
      "Learn about our commitment to quality and how we partner with local suppliers for the freshest produce.",
    category: "Behind the Scenes",
    date: "March 15, 2024",
    readTime: "4 min read",
    image: "/images/blog/fresh-ingredients.jpg",
  },
  {
    id: 5,
    title: "5 Perfect Sides to Pair with Your Favorite Burger",
    excerpt:
      "From loaded fries to onion rings, discover the best sidekicks for your burger experience.",
    category: "Tips",
    date: "March 10, 2024",
    readTime: "3 min read",
    image: "/images/blog/sides-pairing.jpg",
  },
  {
    id: 6,
    title: "Meet Our Head Chef: A Conversation with Ali Hassan",
    excerpt:
      "Get to know the culinary mastermind behind Day & Night's delicious menu and his journey in the food industry.",
    category: "Team",
    date: "March 5, 2024",
    readTime: "6 min read",
    image: "/images/blog/chef-interview.jpg",
  },
];

const categories = ["All", "Recipe", "Announcement", "Promotion", "Tips", "Team"];

export default function Blog() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-secondary-500/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="heading-1 text-white mb-4">Blog & News</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Recipes, promotions, and stories from Day & Night
          </p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  category === "All"
                    ? "bg-primary-600 text-white shadow-lg transform scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-400 text-sm">Blog Image</span>
                  </div>
                  <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiClock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="heading-3 text-gray-800 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More Link */}
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
                  >
                    Read More
                    <FiArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="flex justify-center mt-12 space-x-2">
            <button className="w-10 h-10 bg-primary-600 text-white rounded-full font-medium">
              1
            </button>
            <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition-colors">
              2
            </button>
            <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition-colors">
              3
            </button>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400">
              ...
            </span>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-lg mb-8 opacity-90">
            Stay updated with our latest promotions, new menu items, and
            exclusive offers!
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
