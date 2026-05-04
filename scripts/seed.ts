// Run this script to seed the database with initial data
// Usage: npm run seed

import dotenv from "dotenv";
dotenv.config();

import { getDb, initDb, closeDb } from "../src/lib/db";
import bcrypt from "bcryptjs";

console.log("🌱 Starting database seed...\n");

try {
  // Initialize database tables
  console.log("📁 Initializing database tables...");
  const db = initDb();

  // Clear existing data
  console.log("🗑️  Clearing existing data...");
  db.exec("DELETE FROM menu_items");
  db.exec("DELETE FROM menu_categories");
  db.exec("DELETE FROM users");
  db.exec("DELETE FROM settings");
  db.exec("DELETE FROM orders");
  db.exec("DELETE FROM reviews");

  // Create categories
  console.log("📁 Creating categories...");
  const categories = [
    { name: "Burgers", slug: "burgers", description: "Juicy burgers made with premium ingredients", displayOrder: 1 },
    { name: "Pizza", slug: "pizza", description: "Hand-tossed pizzas with delicious toppings", displayOrder: 2 },
    { name: "Fries", slug: "fries", description: "Crispy golden fries with various seasonings", displayOrder: 3 },
    { name: "Beverages", slug: "beverages", description: "Refreshing drinks and shakes", displayOrder: 4 },
    { name: "Desserts", slug: "desserts", description: "Sweet treats to complete your meal", displayOrder: 5 },
  ];

  const insertCategory = db.prepare(`
    INSERT INTO menu_categories (name, slug, description, displayOrder)
    VALUES (@name, @slug, @description, @displayOrder)
  `);

  for (const cat of categories) {
    insertCategory.run(cat);
  }
  console.log(`✅ Created ${categories.length} categories`);

  // Get category IDs
  const categoryMap = new Map();
  const allCategories = db.prepare("SELECT id, slug FROM menu_categories").all() as any[];
  for (const cat of allCategories) {
    categoryMap.set(cat.slug, cat.id);
  }

  // Create menu items
  console.log("🍔 Creating menu items...");
  const menuItems = [
    // Burgers
    { name: "Classic Beef Burger", slug: "classic-beef-burger", description: "Juicy beef patty with lettuce, tomato, onions, and special sauce", price: 450, categorySlug: "burgers", isPopular: 1 },
    { name: "Chicken Zinger Burger", slug: "chicken-zinger-burger", description: "Crispy fried chicken fillet with mayo and lettuce", price: 420, categorySlug: "burgers", isPopular: 1 },
    { name: "Cheese Burger", slug: "cheese-burger", description: "Beef patty topped with melted cheese and fresh vegetables", price: 480, categorySlug: "burgers", isPopular: 0 },
    { name: "Double Decker Burger", slug: "double-decker-burger", description: "Two beef patties with double cheese and special sauce", price: 650, categorySlug: "burgers", isPopular: 1 },
    { name: "Veggie Burger", slug: "veggie-burger", description: "Plant-based patty with fresh vegetables and herbs", price: 380, categorySlug: "burgers", isVegetarian: 1 },

    // Pizza
    { name: "Pepperoni Pizza", slug: "pepperoni-pizza", description: "Classic pepperoni with mozzarella cheese and tomato sauce", price: 1200, categorySlug: "pizza", isPopular: 1 },
    { name: "Chicken Tikka Pizza", slug: "chicken-tikka-pizza", description: "Spicy chicken tikka with onions, peppers, and cheese", price: 1350, categorySlug: "pizza", isPopular: 1 },
    { name: "Margherita Pizza", slug: "margherita-pizza", description: "Fresh tomatoes, mozzarella, and basil leaves", price: 950, categorySlug: "pizza", isVegetarian: 1 },
    { name: "BBQ Chicken Pizza", slug: "bbq-chicken-pizza", description: "Grilled chicken with BBQ sauce, onions, and cheese", price: 1400, categorySlug: "pizza", isPopular: 0 },
    { name: "Supreme Pizza", slug: "supreme-pizza", description: "Loaded with pepperoni, sausage, peppers, onions, and olives", price: 1550, categorySlug: "pizza", isPopular: 1 },

    // Fries
    { name: "Classic Fries", slug: "classic-fries", description: "Crispy golden french fries with salt", price: 200, categorySlug: "fries", isPopular: 0 },
    { name: "Cheesy Fries", slug: "cheesy-fries", description: "Fries topped with melted cheese and herbs", price: 280, categorySlug: "fries", isPopular: 1 },
    { name: "Peri Peri Fries", slug: "peri-peri-fries", description: "Spicy peri peri seasoned fries", price: 250, categorySlug: "fries", isPopular: 0 },
    { name: "Loaded Fries", slug: "loaded-fries", description: "Fries with cheese, bacon bits, and sour cream", price: 350, categorySlug: "fries", isPopular: 1 },

    // Beverages
    { name: "Coca Cola", slug: "coca-cola", description: "Chilled soft drink (500ml)", price: 100, categorySlug: "beverages", isPopular: 0 },
    { name: "Pepsi", slug: "pepsi", description: "Chilled soft drink (500ml)", price: 100, categorySlug: "beverages", isPopular: 0 },
    { name: "Fresh Lime", slug: "fresh-lime", description: "Freshly squeezed lime juice with ice", price: 150, categorySlug: "beverages", isVegetarian: 1 },
    { name: "Mango Shake", slug: "mango-shake", description: "Creamy mango milkshake", price: 250, categorySlug: "beverages", isPopular: 1 },
    { name: "Chocolate Shake", slug: "chocolate-shake", description: "Rich chocolate milkshake", price: 280, categorySlug: "beverages", isPopular: 0 },

    // Desserts
    { name: "Chocolate Brownie", slug: "chocolate-brownie", description: "Warm chocolate brownie with vanilla ice cream", price: 320, categorySlug: "desserts", isPopular: 1 },
    { name: "Ice Cream Sundae", slug: "ice-cream-sundae", description: "Three scoops with toppings and cherry", price: 280, categorySlug: "desserts", isPopular: 0 },
    { name: "Apple Pie", slug: "apple-pie", description: "Warm apple pie with cinnamon", price: 250, categorySlug: "desserts", isVegetarian: 1 },
    { name: "Gulab Jamun", slug: "gulab-jamun", description: "Traditional sweet with rabri", price: 220, categorySlug: "desserts", isPopular: 0 },
  ];

  const insertMenuItem = db.prepare(`
    INSERT INTO menu_items (name, slug, description, price, categoryId, isPopular, isVegetarian, isAvailable, preparationTime)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);

  for (const item of menuItems) {
    const categoryId = categoryMap.get(item.categorySlug);
    insertMenuItem.run(
      item.name,
      item.slug,
      item.description,
      item.price,
      categoryId,
      item.isPopular || 0,
      item.isVegetarian || 0,
      15
    );
  }
  console.log(`✅ Created ${menuItems.length} menu items`);

  // Create admin user
  console.log("👤 Creating admin user...");
  const hashedPassword = bcrypt.hashSync("admin123", 10);
  db.prepare(`
    INSERT INTO users (name, email, password, phone, role, emailVerified)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run("Admin", "admin@dayandnight.com", hashedPassword, "+92 300 1234567", "admin", new Date().toISOString());
  console.log("✅ Created admin user: admin@dayandnight.com (password: admin123)");

  // Create settings
  console.log("⚙️  Creating settings...");
  const settings = {
    restaurantInfo: JSON.stringify({
      name: "Day and Night",
      address: "Bhittai Chowk, Gambat, Sindh, Pakistan",
      phone: "+92 300 1234567",
      email: "info@dayandnightgambat.com",
    }),
    openingHours: JSON.stringify({
      monday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
      tuesday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
      wednesday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
      thursday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
      friday: { isOpen: true, openTime: "11:00", closeTime: "00:00" },
      saturday: { isOpen: true, openTime: "11:00", closeTime: "00:00" },
      sunday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
    }),
    deliverySettings: JSON.stringify({
      isEnabled: true,
      fee: 100,
      freeDeliveryAbove: 1500,
      areas: ["Gambat"],
    }),
  };

  for (const [key, value] of Object.entries(settings)) {
    db.prepare(`
      INSERT OR REPLACE INTO settings (key, value, updatedAt)
      VALUES (?, ?, CURRENT_TIMESTAMP)
    `).run(key, value);
  }
  console.log("✅ Created settings");

  console.log("\n✨ Database seeded successfully!\n");
  console.log("📋 Summary:");
  console.log(`   - Categories: ${categories.length}`);
  console.log(`   - Menu Items: ${menuItems.length}`);
  console.log(`   - Admin User: admin@dayandnight.com`);
  console.log(`   - Database File: database.sqlite\n`);
  console.log("🚀 You can now run: npm run dev\n");

  closeDb();
  process.exit(0);
} catch (error) {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
}
