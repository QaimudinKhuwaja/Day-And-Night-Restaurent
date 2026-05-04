import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET all menu items
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    let sql = `
      SELECT mi.*, mc.name as category_name, mc.slug as category_slug
      FROM menu_items mi
      LEFT JOIN menu_categories mc ON mi.category_id = mc.id
      WHERE mi.is_available = true
    `;
    const params: any[] = [];

    if (category) {
      sql += " AND mi.category_id = $1";
      params.push(category);
    }

    sql += " ORDER BY mi.is_popular DESC, mi.name ASC";

    const result = await query(sql, params);
    const items = result.rows.map((row: any) => ({
      ...row,
      _id: row.id.toString(),
      id: row.id.toString(),
      categoryId: row.category_id?.toString(),
      categoryName: row.category_name || "Uncategorized",
      categorySlug: row.category_slug,
      isPopular: row.is_popular,
      isVegetarian: row.is_vegetarian,
      isAvailable: row.is_available,
      preparationTime: row.preparation_time,
      images: typeof row.images === 'string' ? JSON.parse(row.images) : row.images,
      customizations: typeof row.customizations === 'string' ? JSON.parse(row.customizations) : row.customizations,
      category: row.category_id
        ? { _id: row.category_id.toString(), name: row.category_name, slug: row.category_slug }
        : null,
    }));

    return NextResponse.json({ items });
  } catch (error: any) {
    console.error("Error fetching menu items:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch menu items" },
      { status: 500 }
    );
  }
}

// POST create new menu item
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("Creating menu item with data:", body);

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

    const insertSql = `
      INSERT INTO menu_items (
        name, slug, description, price, category_id, image_url,
        is_popular, is_vegetarian, is_available, preparation_time
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;

    const result = await query(insertSql, [
      name,
      itemSlug,
      description,
      parseInt(price) || 0,
      category || null,
      image_url || null,
      isPopular ? true : false,
      isVegetarian ? true : false,
      isAvailable !== undefined ? (isAvailable ? true : false) : true,
      preparationTime || 15
    ]);

    const item = result.rows[0];

    return NextResponse.json(
      { 
        item: { 
          ...item, 
          _id: item.id.toString(),
          image_url: item.image_url,
        },
        message: "Menu item created successfully" 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating menu item:", error);
    console.error("Error stack:", error.stack);
    return NextResponse.json(
      { error: error.message || "Failed to create menu item" },
      { status: 500 }
    );
  }
}
