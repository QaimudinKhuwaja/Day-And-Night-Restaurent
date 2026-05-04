// Fix: Set all menu items to available
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

import { query, closeDb } from "../src/lib/db-postgres";

async function fixMenuItemsAvailability() {
  try {
    console.log("🔧 Fixing menu items availability...\n");

    // Update all menu items to be available
    const result = await query(`
      UPDATE menu_items 
      SET is_available = true, updated_at = CURRENT_TIMESTAMP
      WHERE is_available = false OR is_available IS NULL
    `);

    console.log(`✅ Updated ${result.rowCount} menu items to available\n`);

    // Show current status
    const statusResult = await query(`
      SELECT id, name, is_available 
      FROM menu_items 
      ORDER BY id
    `);

    console.log("📊 Current menu items status:");
    statusResult.rows.forEach((row: any) => {
      console.log(`   ${row.id}. ${row.name} - ${row.is_available ? '✅ Available' : '❌ Unavailable'}`);
    });

    await closeDb();
    process.exit(0);
  } catch (error: any) {
    console.error("❌ Error:", error.message);
    console.error(error);
    process.exit(1);
  }
}

fixMenuItemsAvailability();
