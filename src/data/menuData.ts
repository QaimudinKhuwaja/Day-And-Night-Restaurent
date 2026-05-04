export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
}

export const menuItems: MenuItem[] = [
  // Burgers
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy beef patty with lettuce, tomato, onions, and special sauce",
    price: 450,
    category: "Burgers",
    image: "/images/burgers/classic-beef-burger.jpg",
    isPopular: true,
  },
  {
    id: 2,
    name: "Chicken Zinger Burger",
    description: "Crispy fried chicken fillet with mayo and lettuce",
    price: 420,
    category: "Burgers",
    image: "/images/burgers/chicken-zinger.jpg",
    isPopular: true,
  },
  {
    id: 3,
    name: "Cheese Burger",
    description: "Beef patty topped with melted cheese and fresh vegetables",
    price: 480,
    category: "Burgers",
    image: "/images/burgers/cheese-burger.jpg",
  },
  {
    id: 4,
    name: "Double Decker Burger",
    description: "Two beef patties with double cheese and special sauce",
    price: 650,
    category: "Burgers",
    image: "/images/burgers/double-decker.jpg",
    isPopular: true,
  },
  {
    id: 5,
    name: "Veggie Burger",
    description: "Plant-based patty with fresh vegetables and herbs",
    price: 380,
    category: "Burgers",
    image: "/images/burgers/veggie-burger.jpg",
    isVegetarian: true,
  },

  // Pizza
  {
    id: 6,
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with mozzarella cheese and tomato sauce",
    price: 1200,
    category: "Pizza",
    image: "/images/pizza/pepperoni.jpg",
    isPopular: true,
  },
  {
    id: 7,
    name: "Chicken Tikka Pizza",
    description: "Spicy chicken tikka with onions, peppers, and cheese",
    price: 1350,
    category: "Pizza",
    image: "/images/pizza/chicken-tikka.jpg",
    isPopular: true,
  },
  {
    id: 8,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, and basil leaves",
    price: 950,
    category: "Pizza",
    image: "/images/pizza/margherita.jpg",
    isVegetarian: true,
  },
  {
    id: 9,
    name: "BBQ Chicken Pizza",
    description: "Grilled chicken with BBQ sauce, onions, and cheese",
    price: 1400,
    category: "Pizza",
    image: "/images/pizza/bbq-chicken.jpg",
  },
  {
    id: 10,
    name: "Supreme Pizza",
    description: "Loaded with pepperoni, sausage, peppers, onions, and olives",
    price: 1550,
    category: "Pizza",
    image: "/images/pizza/supreme.jpg",
    isPopular: true,
  },

  // Fries
  {
    id: 11,
    name: "Classic Fries",
    description: "Crispy golden french fries with salt",
    price: 200,
    category: "Fries",
    image: "/images/fries/classic.jpg",
  },
  {
    id: 12,
    name: "Cheesy Fries",
    description: "Fries topped with melted cheese and herbs",
    price: 280,
    category: "Fries",
    image: "/images/fries/cheesy.jpg",
    isPopular: true,
  },
  {
    id: 13,
    name: "Peri Peri Fries",
    description: "Spicy peri peri seasoned fries",
    price: 250,
    category: "Fries",
    image: "/images/fries/peri-peri.jpg",
  },
  {
    id: 14,
    name: "Loaded Fries",
    description: "Fries with cheese, bacon bits, and sour cream",
    price: 350,
    category: "Fries",
    image: "/images/fries/loaded.jpg",
    isPopular: true,
  },

  // Beverages
  {
    id: 15,
    name: "Coca Cola",
    description: "Chilled soft drink (500ml)",
    price: 100,
    category: "Beverages",
    image: "/images/beverages/coca-cola.jpg",
  },
  {
    id: 16,
    name: "Pepsi",
    description: "Chilled soft drink (500ml)",
    price: 100,
    category: "Beverages",
    image: "/images/beverages/pepsi.jpg",
  },
  {
    id: 17,
    name: "Fresh Lime",
    description: "Freshly squeezed lime juice with ice",
    price: 150,
    category: "Beverages",
    image: "/images/beverages/fresh-lime.jpg",
    isVegetarian: true,
  },
  {
    id: 18,
    name: "Mango Shake",
    description: "Creamy mango milkshake",
    price: 250,
    category: "Beverages",
    image: "/images/beverages/mango-shake.jpg",
    isPopular: true,
  },
  {
    id: 19,
    name: "Chocolate Shake",
    description: "Rich chocolate milkshake",
    price: 280,
    category: "Beverages",
    image: "/images/beverages/chocolate-shake.jpg",
  },

  // Desserts
  {
    id: 20,
    name: "Chocolate Brownie",
    description: "Warm chocolate brownie with vanilla ice cream",
    price: 320,
    category: "Desserts",
    image: "/images/desserts/brownie.jpg",
    isPopular: true,
  },
  {
    id: 21,
    name: "Ice Cream Sundae",
    description: "Three scoops with toppings and cherry",
    price: 280,
    category: "Desserts",
    image: "/images/desserts/sundae.jpg",
  },
  {
    id: 22,
    name: "Apple Pie",
    description: "Warm apple pie with cinnamon",
    price: 250,
    category: "Desserts",
    image: "/images/desserts/apple-pie.jpg",
    isVegetarian: true,
  },
  {
    id: 23,
    name: "Gulab Jamun",
    description: "Traditional sweet with rabri",
    price: 220,
    category: "Desserts",
    image: "/images/desserts/gulab-jamun.jpg",
  },
];

export const categories = [
  "All",
  "Burgers",
  "Pizza",
  "Fries",
  "Beverages",
  "Desserts",
];

export const testimonials = [
  {
    id: 1,
    name: "Ahmed Khan",
    comment:
      "Best fast food in Gambat! The Chicken Zinger Burger is absolutely delicious. Highly recommended!",
    rating: 5,
    image: "/images/testimonials/customer1.jpg",
  },
  {
    id: 2,
    name: "Fatima Ali",
    comment:
      "Amazing pizza and great service. The staff is very friendly and the place is clean. Will definitely come back!",
    rating: 5,
    image: "/images/testimonials/customer2.jpg",
  },
  {
    id: 3,
    name: "Hassan Raza",
    comment:
      "The loaded fries are to die for! Perfect spot for a quick bite with friends. Love the atmosphere.",
    rating: 4,
    image: "/images/testimonials/customer3.jpg",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    comment:
      "Great food at reasonable prices. The delivery is always on time. Day and Night is my go-to place!",
    rating: 5,
    image: "/images/testimonials/customer4.jpg",
  },
];

export const featuredDishes = menuItems.filter((item) => item.isPopular);

export const openingHours = {
  monday: "11:00 AM - 11:00 PM",
  tuesday: "11:00 AM - 11:00 PM",
  wednesday: "11:00 AM - 11:00 PM",
  thursday: "11:00 AM - 11:00 PM",
  friday: "11:00 AM - 12:00 AM",
  saturday: "11:00 AM - 12:00 AM",
  sunday: "11:00 AM - 11:00 PM",
};

export const contactInfo = {
  address: "Bhittai Chowk, Gambat, Sindh, Pakistan",
  phone: "+92 300 1234567",
  email: "info@dayandnightgambat.com",
};
