import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db-postgres";

// GET single order
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sql = "SELECT * FROM orders WHERE id = $1";
    const result = await query(sql, [params.id]);

    if (!result.rows.length) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const order = result.rows[0];
    const parsedOrder = {
      ...order,
      _id: order.id.toString(),
      orderNumber: order.order_number,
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
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
      status_history: typeof order.status_history === 'string' ? JSON.parse(order.status_history) : order.status_history,
    };

    return NextResponse.json({ order: parsedOrder });
  } catch (error: any) {
    console.error("Error fetching order:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch order" },
      { status: 500 }
    );
  }
}

// PUT update order status
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { orderStatus, paymentStatus } = body;

    // Get current order
    const currentOrder = await query("SELECT status_history FROM orders WHERE id = $1", [params.id]);
    if (!currentOrder.rows.length) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const history = typeof currentOrder.rows[0].status_history === 'string' 
      ? JSON.parse(currentOrder.rows[0].status_history) 
      : currentOrder.rows[0].status_history || [];

    // Add new status to history
    if (orderStatus) {
      history.push({
        status: orderStatus,
        timestamp: new Date().toISOString(),
        note: "Status updated by admin",
      });
    }

    const updates: string[] = [];
    const updateValues: any[] = [];
    let paramIndex = 1;

    if (orderStatus) {
      updates.push(`order_status = $${paramIndex++}`);
      updateValues.push(orderStatus);
      updates.push(`status_history = $${paramIndex++}`);
      updateValues.push(JSON.stringify(history));

      if (orderStatus === "delivered") {
        updates.push(`actual_delivery_time = $${paramIndex++}`);
        updateValues.push(new Date().toISOString());
      }
    }

    if (paymentStatus) {
      updates.push(`payment_status = $${paramIndex++}`);
      updateValues.push(paymentStatus);
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);

    updateValues.push(params.id);

    const updateSql = `
      UPDATE orders 
      SET ${updates.join(", ")} 
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await query(updateSql, updateValues);

    const order = result.rows[0];
    const parsedOrder = {
      ...order,
      _id: order.id.toString(),
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
      status_history: typeof order.status_history === 'string' ? JSON.parse(order.status_history) : order.status_history,
    };

    return NextResponse.json({
      order: parsedOrder,
      message: "Order updated successfully",
    });
  } catch (error: any) {
    console.error("Error updating order:", error);
    console.error("Error stack:", error.stack);
    return NextResponse.json(
      { error: error.message || "Failed to update order" },
      { status: 500 }
    );
  }
}

// DELETE/CANCEL order
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get current order
    const currentOrder = await query("SELECT order_status, status_history FROM orders WHERE id = $1", [params.id]);
    if (!currentOrder.rows.length) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const order = currentOrder.rows[0];

    // Can only cancel pending or confirmed orders
    if (!["pending", "confirmed"].includes(order.order_status)) {
      return NextResponse.json(
        { error: "Cannot cancel order that is already being prepared" },
        { status: 400 }
      );
    }

    const history = typeof order.status_history === 'string' 
      ? JSON.parse(order.status_history) 
      : order.status_history || [];

    history.push({
      status: "cancelled",
      timestamp: new Date().toISOString(),
      note: "Order cancelled",
    });

    const updateSql = `
      UPDATE orders 
      SET order_status = $1, status_history = $2, updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING *
    `;

    const result = await query(updateSql, ["cancelled", JSON.stringify(history), params.id]);

    const updatedOrder = result.rows[0];
    const parsedOrder = {
      ...updatedOrder,
      _id: updatedOrder.id.toString(),
      items: typeof updatedOrder.items === 'string' ? JSON.parse(updatedOrder.items) : updatedOrder.items,
      status_history: typeof updatedOrder.status_history === 'string' ? JSON.parse(updatedOrder.status_history) : updatedOrder.status_history,
    };

    return NextResponse.json({
      order: parsedOrder,
      message: "Order cancelled successfully",
    });
  } catch (error: any) {
    console.error("Error cancelling order:", error);
    return NextResponse.json(
      { error: error.message || "Failed to cancel order" },
      { status: 500 }
    );
  }
}
