import Image from "next/image";
import { FiUsers, FiTarget, FiAward, FiHeart } from "react-icons/fi";

export default function About() {
  const team = [
    {
      name: "Muhammad Ahmed",
      role: "Founder & CEO",
      image: "/images/team/ceo.jpg",
    },
    {
      name: "Ali Hassan",
      role: "Head Chef",
      image: "/images/team/chef.jpg",
    },
    {
      name: "Fatima Khan",
      role: "Manager",
      image: "/images/team/manager.jpg",
    },
    {
      name: "Hassan Raza",
      role: "Customer Service",
      image: "/images/team/service.jpg",
    },
  ];

  const values = [
    {
      icon: FiHeart,
      title: "Quality First",
      description:
        "We use only the freshest ingredients to ensure every dish meets our high standards.",
    },
    {
      icon: FiTarget,
      title: "Customer Satisfaction",
      description:
        "Your happiness is our priority. We strive to exceed expectations with every order.",
    },
    {
      icon: FiAward,
      title: "Excellence",
      description:
        "We continuously improve our recipes and service to deliver the best experience.",
    },
    {
      icon: FiUsers,
      title: "Community",
      description:
        "We're proud to be part of Gambat and serve our wonderful community.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-secondary-500/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="heading-1 text-white mb-4">About Us</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Discover the story behind Day & Night - Gambat&apos;s favorite fast
            food destination
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Day and Night Restaurant was founded with a simple mission: to
                  bring delicious, high-quality fast food to the people of
                  Gambat. Located at Bhittai Chowk, we&apos;ve been serving our
                  community with passion and dedication.
                </p>
                <p>
                  What started as a small eatery has grown into one of
                  Gambat&apos;s most beloved restaurants. Our success is built
                  on a foundation of using fresh ingredients, maintaining
                  consistent quality, and treating every customer like family.
                </p>
                <p>
                  Today, we continue to innovate our menu while staying true to
                  the recipes and values that made us popular. From our
                  signature burgers to our hand-tossed pizzas, every dish is
                  prepared with care and attention to detail.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
              <span className="text-gray-400">Restaurant Interior Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FiTarget className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="heading-3 text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide exceptional fast food experiences by serving
                delicious, fresh, and affordable meals while maintaining the
                highest standards of quality and customer service in Gambat.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FiAward className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="heading-3 text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To become the leading fast food restaurant in Sindh, known for
                our commitment to quality, innovation, and creating memorable
                dining experiences for families and friends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The talented people behind Day & Night&apos;s success
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  <span className="text-gray-400">Team Photo</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-heading font-bold text-lg text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                5+
              </div>
              <div className="text-white/80">Years of Service</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                50+
              </div>
              <div className="text-white/80">Menu Items</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                10K+
              </div>
              <div className="text-white/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                4.8
              </div>
              <div className="text-white/80">Average Rating</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
