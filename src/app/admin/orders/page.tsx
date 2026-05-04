"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FiEye, FiCheck, FiX, FiClock, FiTruck } from "react-icons/fi";

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: any[];
  orderType: string;
  total: number;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchOrders = async () => {
    try {
      const url = filter === "all" ? "/api/orders" : `/api/orders?status=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus: status }),
      });

      if (res.ok) {
        fetchOrders();
        if (selectedOrder?.id === orderId) {
          setSelectedOrder(null);
        }
      }
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
      confirmed: "bg-blue-100 text-blue-800 border-blue-300",
      preparing: "bg-purple-100 text-purple-800 border-purple-300",
      ready: "bg-green-100 text-green-800 border-green-300",
      "out-for-delivery": "bg-indigo-100 text-indigo-800 border-indigo-300",
      delivered: "bg-gray-100 text-gray-800 border-gray-300",
      cancelled: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-300";
  };

  const statusButtons = [
    { value: "pending", label: "Pending", icon: FiClock },
    { value: "confirmed", label: "Confirmed", icon: FiCheck },
    { value: "preparing", label: "Preparing", icon: FiClock },
    { value: "ready", label: "Ready", icon: FiCheck },
    { value: "out-for-delivery", label: "Out for Delivery", icon: FiTruck },
    { value: "delivered", label: "Delivered", icon: FiCheck },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold text-gray-800">Orders Management</h2>
        <p className="text-gray-600 mt-1">View and manage all customer orders</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "All Orders" },
            { value: "pending", label: "Pending" },
            { value: "confirmed", label: "Confirmed" },
            { value: "preparing", label: "Preparing" },
            { value: "ready", label: "Ready" },
            { value: "delivered", label: "Delivered" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === item.value
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Order #</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Customer</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Items</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Total</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Type</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 text-sm font-bold text-gray-800">{order.orderNumber}</td>
                    <td className="py-4 px-6 text-sm">
                      <div>
                        <div className="font-medium">{order.customerName}</div>
                        <div className="text-gray-500 text-xs">{order.customerPhone}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                    </td>
                    <td className="py-4 px-6 text-sm font-bold text-primary-600">
                      Rs. {order.total}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600 capitalize">{order.orderType}</td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
                      >
                        <FiEye className="w-4 h-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
              <h3 className="text-xl font-heading font-bold">Order Details</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Order Number</p>
                  <p className="font-bold">{selectedOrder.orderNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date & Time</p>
                  <p className="font-medium">
                    {new Date(selectedOrder.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Customer Info */}
              <div>
                <h4 className="font-bold text-gray-800 mb-2">Customer Information</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <p><span className="text-gray-600">Name:</span> {selectedOrder.customerName}</p>
                  <p><span className="text-gray-600">Phone:</span> {selectedOrder.customerPhone}</p>
                  <p><span className="text-gray-600">Email:</span> {selectedOrder.customerEmail}</p>
                  <p><span className="text-gray-600">Type:</span> {selectedOrder.orderType}</p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-bold text-gray-800 mb-2">Order Items</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  {selectedOrder.items.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-3 py-2 border-b last:border-0">
                      {/* Item Image */}
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                        {item.image_url ? (
                          <Image
                            src={item.image_url}
                            alt={item.name}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
                            <span className="text-gray-400 text-xs font-bold">
                              {item.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">
                          {item.quantity}x {item.name}
                        </p>
                        {item.notes && (
                          <p className="text-xs text-gray-500">Note: {item.notes}</p>
                        )}
                      </div>
                      <span className="font-medium text-gray-700">
                        Rs. {item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-3 mt-2 border-t-2 border-gray-300 font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary-600">Rs. {selectedOrder.total}</span>
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div>
                <h4 className="font-bold text-gray-800 mb-3">Update Order Status</h4>
                <div className="grid grid-cols-3 gap-2">
                  {statusButtons.map((btn) => (
                    <button
                      key={btn.value}
                      onClick={() => updateOrderStatus(selectedOrder.id, btn.value)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center ${
                        selectedOrder.orderStatus === btn.value
                          ? "bg-primary-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <btn.icon className="w-4 h-4 mr-1" />
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cancel Order */}
              {selectedOrder.orderStatus !== "cancelled" && selectedOrder.orderStatus !== "delivered" && (
                <div>
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, "cancelled")}
                    className="w-full bg-red-100 hover:bg-red-200 text-red-700 font-medium py-3 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <FiX className="w-5 h-5 mr-2" />
                    Cancel Order
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
