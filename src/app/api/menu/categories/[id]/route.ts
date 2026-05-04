import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET single category
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sql = "SELECT * FROM menu_categories WHERE id = $1";
    const result = await query(sql, [params.id]);

    if (!result.rows.length) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const category = result.rows[0];
    const parsedCategory = {
      ...category,
      _id: category.id.toString(),
      displayOrder: category.display_order,
      isActive: category.is_active,
    };

    return NextResponse.json({ category: parsedCategory });
  } catch (error: any) {
    console.error("Error fetching category:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch category" },
      { status: 500 }
    );
  }
}

// PUT update category
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { name, slug, description, image, displayOrder, isActive } = body;

    const updateSql = `
      UPDATE menu_categories
      SET name = $1, slug = $2, description = $3, image = $4, 
          display_order = $5, is_active = $6, updated_at = CURRENT_TIMESTAMP
      WHERE id = $7
      RETURNING *
    `;

    const result = await query(updateSql, [
      name,
      slug,
      description || null,
      image || null,
      displayOrder !== undefined ? displayOrder : 0,
      isActive !== undefined ? isActive : true,
      params.id
    ]);

    if (!result.rows.length) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const category = result.rows[0];

    return NextResponse.json({
      category: { 
        ...category, 
        _id: category.id.toString(),
        displayOrder: category.display_order,
        isActive: category.is_active,
      },
      message: "Category updated successfully",
    });
  } catch (error: any) {
    console.error("Error updating category:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update category" },
      { status: 500 }
    );
  }
}

// DELETE category
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const deleteResult = await query("DELETE FROM menu_categories WHERE id = $1", [params.id]);

    if (deleteResult.rowCount === 0) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Category deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting category:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete category" },
      { status: 500 }
    );
  }
}
