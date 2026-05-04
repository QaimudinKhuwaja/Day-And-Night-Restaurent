import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";
import bcrypt from "bcryptjs";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingResult = await query(
      "SELECT id FROM users WHERE email = $1",
      [validatedData.email]
    );

    if (existingResult.rows.length > 0) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    // Create new user
    const result = await query(
      `INSERT INTO users (name, email, password, phone, role, email_verified_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING id, name, email, role`,
      [validatedData.name, validatedData.email, hashedPassword, validatedData.phone || null, "customer"]
    );

    const user = result.rows[0];

    return NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: (error as any).issues?.[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
