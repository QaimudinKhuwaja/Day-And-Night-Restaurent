import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET single menu item
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sql = `
      SELECT mi.*, mc.name as category_name, mc.slug as category_slug
      FROM menu_items mi
      LEFT JOIN menu_categories mc ON mi.category_id = mc.id
      WHERE mi.id = $1
    `;

    const result = await query(sql, [params.id]);

    if (!result.rows.length) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 });
    }

    const item = result.rows[0];
    const parsedItem = {
      ...item,
      _id: item.id.toString(),
      id: item.id.toString(),
      categoryId: item.category_id?.toString(),
      categoryName: item.category_name,
      categorySlug: item.category_slug,
      isPopular: item.is_popular,
      isVegetarian: item.is_vegetarian,
      isAvailable: item.is_available,
      preparationTime: item.preparation_time,
      image_url: item.image_url,
      images: typeof item.images === 'string' ? JSON.parse(item.images) : item.images,
      customizations: typeof item.customizations === 'string' ? JSON.parse(item.customizations) : item.customizations,
    };

    return NextResponse.json({ item: parsedItem });
  } catch (error: any) {
    console.error("Error fetching menu item:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch menu item" },
      { status: 500 }
    );
  }
}

// PUT update menu item
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    console.log("Updating menu item:", params.id, body);

    const {
      name,
      slug,
      description,
      price,
      category,
      image_url,
      isPopular,
      isVegetarian,
      isAvailable,
      preparationTime,
    } = body;

    // Validate required fields
    if (!name || !description || !price) {
      return NextResponse.json(
        { error: "Name, description, and price are required" },
        { status: 400 }
      );
    }

    const itemSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const updateSql = `
      UPDATE menu_items
      SET name = $1, slug = $2, description = $3, price = $4, category_id = $5, image_url = $6,
          is_popular = $7, is_vegetarian = $8, is_available = $9, 
          preparation_time = $10, updated_at = CURRENT_TIMESTAMP
      WHERE id = $11
      RETURNING *
    `;

    const result = await query(updateSql, [
      name,
      itemSlug,
      description,
      parseInt(price) || 0,
      category || null,
      image_url || null,
      isPopular ? true : false,
      isVegetarian ? true : false,
      isAvailable !== undefined ? (isAvailable ? true : false) : true,
      preparationTime || 15,
      params.id
    ]);

    const item = result.rows[0];

    return NextResponse.json({
      item: { ...item, _id: item.id.toString(), image_url: item.image_url },
      message: "Menu item updated successfully",
    });
  } catch (error: any) {
    console.error("Error updating menu item:", error);
    console.error("Error stack:", error.stack);
    return NextResponse.json(
      { error: error.message || "Failed to update menu item" },
      { status: 500 }
    );
  }
}

// DELETE menu item
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await query("DELETE FROM menu_items WHERE id = $1", [params.id]);

    return NextResponse.json({ message: "Menu item deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting menu item:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete menu item" },
      { status: 500 }
    );
  }
}
