// Add image_url column to menu_items table
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

import { query, closeDb } from "../src/lib/db-postgres";

async function addImageUrlColumn() {
  try {
    console.log("🔧 Adding image_url column to menu_items table...\n");

    // Check if column already exists
    const checkResult = await query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'menu_items' AND column_name = 'image_url'
    `);

    if (checkResult.rows.length > 0) {
      console.log("✅ Column 'image_url' already exists!");
      await closeDb();
      process.exit(0);
    }

    console.log("📝 Column doesn't exist, adding now...");

    // Add image_url column
    await query(`
      ALTER TABLE menu_items 
      ADD COLUMN IF NOT EXISTS image_url VARCHAR(500)
    `);

    console.log("✅ Successfully added 'image_url' column to menu_items table!\n");
    console.log("📋 Column details:");
    console.log("   - Name: image_url");
    console.log("   - Type: VARCHAR(500)");
    console.log("   - Default: NULL");
    console.log("   - Purpose: Store uploaded image URLs\n");

    await closeDb();
    process.exit(0);
  } catch (error: any) {
    console.error("❌ Error adding column:", error.message);
    console.error(error);
    process.exit(1);
  }
}

addImageUrlColumn();
