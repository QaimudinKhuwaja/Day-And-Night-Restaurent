import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET all orders
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    let sql = "SELECT * FROM orders";
    const params: any[] = [];

    if (status) {
      sql += " WHERE order_status = $1";
      params.push(status);
    }

    sql += " ORDER BY created_at DESC";

    const result = await query(sql, params);
    const orders = result.rows.map((row: any) => ({
      ...row,
      _id: row.id.toString(),
      orderNumber: row.order_number,
      customerName: row.customer_name,
      customerPhone: row.customer_phone,
      customerEmail: row.customer_email,
      orderType: row.order_type,
      deliveryAddress: row.delivery_address,
      paymentMethod: row.payment_method,
      paymentStatus: row.payment_status,
      orderStatus: row.order_status,
      subtotal: row.subtotal,
      deliveryFee: row.delivery_fee,
      total: row.total,
      statusHistory: row.status_history,
      specialInstructions: row.special_instructions,
      items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items,
      status_history: typeof row.status_history === 'string' ? JSON.parse(row.status_history) : row.status_history,
    }));

    return NextResponse.json({ orders });
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// POST create new order
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("Received order data:", body);

    const {
      customerInfo,
      items,
      orderType,
      deliveryAddress,
      paymentMethod,
      specialInstructions,
    } = body;

    // Validate required fields
    if (!customerInfo?.name || !customerInfo?.phone || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Calculate pricing
    const subtotal = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    const deliveryFee = orderType === "delivery" ? 100 : 0;
    const tax = 0;
    const discount = 0;
    const total = subtotal + deliveryFee + tax - discount;

    // Generate order number
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "");
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
    const orderNumber = `DN-${dateStr}-${random}`;

    // Insert order
    const insertSql = `
      INSERT INTO orders (
        order_number, customer_name, customer_phone, customer_email,
        items, order_type, delivery_address, payment_method,
        payment_status, order_status,
        subtotal, delivery_fee, tax, discount, total,
        status_history, special_instructions,
        user_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *
    `;

    const result = await query(insertSql, [
      orderNumber,
      customerInfo.name,
      customerInfo.phone,
      customerInfo.email,
      JSON.stringify(items),
      orderType || "delivery",
      deliveryAddress ? JSON.stringify(deliveryAddress) : null,
      paymentMethod || "cash",
      "pending",
      "pending",
      subtotal,
      deliveryFee,
      tax,
      discount,
      total,
      JSON.stringify([{ status: "pending", timestamp: new Date().toISOString(), note: "Order placed successfully" }]),
      specialInstructions || null,
      null // user_id (null for guest orders)
    ]);

    const order = result.rows[0];

    return NextResponse.json(
      {
        order: {
          ...order,
          _id: order.id.toString(),
          orderNumber: order.order_number, // Map snake_case to camelCase
          customerName: order.customer_name,
          customerPhone: order.customer_phone,
          customerEmail: order.customer_email,
          orderType: order.order_type,
          deliveryAddress: order.delivery_address,
          paymentMethod: order.payment_method,
          paymentStatus: order.payment_status,
          orderStatus: order.order_status,
          subtotal: order.subtotal,
          deliveryFee: order.delivery_fee,
          total: order.total,
          statusHistory: order.status_history,
          specialInstructions: order.special_instructions,
          estimatedDeliveryTime: order.estimated_delivery_time,
          actualDeliveryTime: order.actual_delivery_time,
          createdAt: order.created_at,
          updatedAt: order.updated_at,
          items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
          status_history: typeof order.status_history === 'string' ? JSON.parse(order.status_history) : order.status_history,
        },
        message: "Order placed successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating order:", error);
    console.error("Error stack:", error.stack);
    return NextResponse.json(
      { error: error.message || "Failed to create order" },
      { status: 500 }
    );
  }
}
