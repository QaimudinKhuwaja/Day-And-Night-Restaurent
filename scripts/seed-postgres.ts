// Seed PostgreSQL database with initial data
import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env.local
dotenv.config({ path: path.join(process.cwd(), ".env.local") });

console.log("🔍 Checking DATABASE_URL...");
console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);
if (process.env.DATABASE_URL) {
  const masked = process.env.DATABASE_URL.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@');
  console.log("DATABASE_URL:", masked);
} else {
  console.error("❌ DATABASE_URL not found in .env.local!");
  console.error("📝 Please add your Neon connection string to .env.local");
  process.exit(1);
}

import { initDb, query, closeDb } from "../src/lib/db-postgres";
import bcrypt from "bcryptjs";

async function seedDatabase() {
  try {
    console.log("🌱 Starting PostgreSQL database seed...\n");

    // Initialize tables
    await initDb();

    // Clear existing data
    console.log("\n🗑️  Clearing existing data...");
    await query("DELETE FROM blog_posts");
    await query("DELETE FROM settings");
    await query("DELETE FROM reviews");
    await query("DELETE FROM orders");
    await query("DELETE FROM menu_items");
    await query("DELETE FROM menu_categories");
    await query("DELETE FROM users");
    console.log("✅ Data cleared");

    // Create categories
    console.log("\n📁 Creating categories...");
    const categories = [
      { name: "Burgers", slug: "burgers", description: "Juicy burgers made with premium ingredients", display_order: 1 },
      { name: "Pizza", slug: "pizza", description: "Hand-tossed pizzas with delicious toppings", display_order: 2 },
      { name: "Fries", slug: "fries", description: "Crispy golden fries with various seasonings", display_order: 3 },
      { name: "Beverages", slug: "beverages", description: "Refreshing drinks and shakes", display_order: 4 },
      { name: "Desserts", slug: "desserts", description: "Sweet treats to complete your meal", display_order: 5 },
    ];

    for (const cat of categories) {
      await query(
        `INSERT INTO menu_categories (name, slug, description, display_order)
         VALUES ($1, $2, $3, $4)`,
        [cat.name, cat.slug, cat.description, cat.display_order]
      );
    }
    console.log(`✅ Created ${categories.length} categories`);

    // Get category IDs
    const categoryResult = await query("SELECT id, slug FROM menu_categories");
    const categoryMap = new Map();
    for (const row of categoryResult.rows) {
      categoryMap.set(row.slug, row.id);
    }

    // Create menu items
    console.log("\n🍔 Creating menu items...");
    const menuItems = [
      // Burgers
      { name: "Classic Beef Burger", slug: "classic-beef-burger", description: "Juicy beef patty with lettuce, tomato, onions, and special sauce", price: 450, categorySlug: "burgers", isPopular: true },
      { name: "Chicken Zinger Burger", slug: "chicken-zinger-burger", description: "Crispy fried chicken fillet with mayo and lettuce", price: 420, categorySlug: "burgers", isPopular: true },
      { name: "Cheese Burger", slug: "cheese-burger", description: "Beef patty topped with melted cheese and fresh vegetables", price: 480, categorySlug: "burgers", isPopular: false },
      { name: "Double Decker Burger", slug: "double-decker-burger", description: "Two beef patties with double cheese and special sauce", price: 650, categorySlug: "burgers", isPopular: true },
      { name: "Veggie Burger", slug: "veggie-burger", description: "Plant-based patty with fresh vegetables and herbs", price: 380, categorySlug: "burgers", isVegetarian: true },

      // Pizza
      { name: "Pepperoni Pizza", slug: "pepperoni-pizza", description: "Classic pepperoni with mozzarella cheese and tomato sauce", price: 1200, categorySlug: "pizza", isPopular: true },
      { name: "Chicken Tikka Pizza", slug: "chicken-tikka-pizza", description: "Spicy chicken tikka with onions, peppers, and cheese", price: 1350, categorySlug: "pizza", isPopular: true },
      { name: "Margherita Pizza", slug: "margherita-pizza", description: "Fresh tomatoes, mozzarella, and basil leaves", price: 950, categorySlug: "pizza", isVegetarian: true },
      { name: "BBQ Chicken Pizza", slug: "bbq-chicken-pizza", description: "Grilled chicken with BBQ sauce, onions, and cheese", price: 1400, categorySlug: "pizza", isPopular: false },
      { name: "Supreme Pizza", slug: "supreme-pizza", description: "Loaded with pepperoni, sausage, peppers, onions, and olives", price: 1550, categorySlug: "pizza", isPopular: true },

      // Fries
      { name: "Classic Fries", slug: "classic-fries", description: "Crispy golden french fries with salt", price: 200, categorySlug: "fries", isPopular: false },
      { name: "Cheesy Fries", slug: "cheesy-fries", description: "Fries topped with melted cheese and herbs", price: 280, categorySlug: "fries", isPopular: true },
      { name: "Peri Peri Fries", slug: "peri-peri-fries", description: "Spicy peri peri seasoned fries", price: 250, categorySlug: "fries", isPopular: false },
      { name: "Loaded Fries", slug: "loaded-fries", description: "Fries with cheese, bacon bits, and sour cream", price: 350, categorySlug: "fries", isPopular: true },

      // Beverages
      { name: "Coca Cola", slug: "coca-cola", description: "Chilled soft drink (500ml)", price: 100, categorySlug: "beverages", isPopular: false },
      { name: "Pepsi", slug: "pepsi", description: "Chilled soft drink (500ml)", price: 100, categorySlug: "beverages", isPopular: false },
      { name: "Fresh Lime", slug: "fresh-lime", description: "Freshly squeezed lime juice with ice", price: 150, categorySlug: "beverages", isVegetarian: true },
      { name: "Mango Shake", slug: "mango-shake", description: "Creamy mango milkshake", price: 250, categorySlug: "beverages", isPopular: true },
      { name: "Chocolate Shake", slug: "chocolate-shake", description: "Rich chocolate milkshake", price: 280, categorySlug: "beverages", isPopular: false },

      // Desserts
      { name: "Chocolate Brownie", slug: "chocolate-brownie", description: "Warm chocolate brownie with vanilla ice cream", price: 320, categorySlug: "desserts", isPopular: true },
      { name: "Ice Cream Sundae", slug: "ice-cream-sundae", description: "Three scoops with toppings and cherry", price: 280, categorySlug: "desserts", isPopular: false },
      { name: "Apple Pie", slug: "apple-pie", description: "Warm apple pie with cinnamon", price: 250, categorySlug: "desserts", isVegetarian: true },
      { name: "Gulab Jamun", slug: "gulab-jamun", description: "Traditional sweet with rabri", price: 220, categorySlug: "desserts", isPopular: false },
    ];

    for (const item of menuItems) {
      await query(
        `INSERT INTO menu_items (name, slug, description, price, category_id, is_popular, is_vegetarian)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          item.name,
          item.slug,
          item.description,
          item.price,
          categoryMap.get(item.categorySlug),
          item.isPopular || false,
          item.isVegetarian || false,
        ]
      );
    }
    console.log(`✅ Created ${menuItems.length} menu items`);

    // Create admin user
    console.log("\n👤 Creating admin user...");
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await query(
      `INSERT INTO users (name, email, password, phone, role, email_verified_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      ["Admin", "admin@dayandnight.com", hashedPassword, "+92 300 1234567", "admin", new Date()]
    );
    console.log("✅ Created admin user: admin@dayandnight.com");

    // Create settings
    console.log("\n⚙️  Creating settings...");
    await query(
      `INSERT INTO settings (key, value)
       VALUES ($1, $2)
       ON CONFLICT (key) DO UPDATE SET value = $2`,
      ["restaurant_info", {
        name: "Day and Night",
        address: "Bhittai Chowk, Gambat, Sindh, Pakistan",
        phone: "+92 300 1234567",
        email: "info@dayandnightgambat.com",
      }]
    );
    console.log("✅ Created settings");

    console.log("\n✨ PostgreSQL database seeded successfully!\n");
    console.log("📋 Summary:");
    console.log(`   - Categories: ${categories.length}`);
    console.log(`   - Menu Items: ${menuItems.length}`);
    console.log(`   - Admin User: admin@dayandnight.com`);
    console.log(`   - Database: PostgreSQL\n`);
    console.log("🚀 You can now run: npm run dev\n");

    await closeDb();
    process.exit(0);
  } catch (error) {
    console.error("\n❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
