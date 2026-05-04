import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET all categories
export async function GET() {
  try {
    const sql = `
      SELECT * FROM menu_categories
      WHERE is_active = true
      ORDER BY display_order ASC
    `;

    const result = await query(sql);
    const categories = result.rows.map((row: any) => ({
      ...row,
      _id: row.id.toString(),
      displayOrder: row.display_order,
      isActive: row.is_active,
    }));

    return NextResponse.json({ categories });
  } catch (error: any) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch categories" },
      { status: 500 }
    );
  }
}

// POST create new category
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, slug, description, image, displayOrder, isActive } = body;

    const insertSql = `
      INSERT INTO menu_categories (name, slug, description, image, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const result = await query(insertSql, [
      name,
      slug,
      description || null,
      image || null,
      displayOrder || 0,
      isActive !== undefined ? isActive : true,
    ]);

    const category = result.rows[0];

    return NextResponse.json(
      { 
        category: { 
          ...category, 
          _id: category.id.toString(),
          displayOrder: category.display_order,
          isActive: category.is_active,
        },
        message: "Category created successfully" 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create category" },
      { status: 500 }
    );
  }
}
