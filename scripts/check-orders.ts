// Check orders in database
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "database.sqlite");
const db = new Database(dbPath);

console.log("🔍 Checking orders in database...\n");

try {
  // Check if orders table exists
  const tableExists = db.prepare(`
    SELECT name FROM sqlite_master WHERE type='table' AND name='orders'
  `).get();

  if (!tableExists) {
    console.log("❌ Orders table doesn't exist!");
    console.log("Run 'npm run seed' to create tables");
    process.exit(1);
  }

  console.log("✅ Orders table exists\n");

  // Get all orders
  const orders = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all();

  if (orders.length === 0) {
    console.log("📭 No orders found in database yet");
    console.log("\n💡 To test: Place an order from http://localhost:3000/order");
  } else {
    console.log(`📦 Found ${orders.length} order(s):\n`);
    
    orders.forEach((order: any, index) => {
      console.log(`\n--- Order #${index + 1} ---`);
      console.log(`ID: ${order.id}`);
      console.log(`Order Number: ${order.orderNumber}`);
      console.log(`Customer: ${order.customerName}`);
      console.log(`Phone: ${order.customerPhone}`);
      console.log(`Email: ${order.customerEmail}`);
      console.log(`Items: ${order.items}`);
      console.log(`Order Type: ${order.orderType}`);
      console.log(`Total: Rs. ${order.total}`);
      console.log(`Status: ${order.orderStatus}`);
      console.log(`Payment: ${order.paymentMethod} (${order.paymentStatus})`);
      console.log(`Created: ${order.createdAt}`);
    });
  }

  // Also check menu items
  console.log("\n\n--- Menu Items ---");
  const menuItems = db.prepare("SELECT COUNT(*) as count FROM menu_items").get() as any;
  console.log(`Total menu items: ${menuItems.count}`);

  // Check categories
  console.log("\n--- Categories ---");
  const categories = db.prepare("SELECT COUNT(*) as count FROM menu_categories").get() as any;
  console.log(`Total categories: ${categories.count}`);

} catch (error: any) {
  console.error("❌ Error:", error.message);
  process.exit(1);
} finally {
  db.close();
}
