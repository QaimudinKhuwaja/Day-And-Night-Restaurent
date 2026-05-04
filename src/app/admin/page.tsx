"use client";

import { useEffect, useState } from "react";
import { FiShoppingBag, FiDollarSign, FiTrendingUp, FiClock } from "react-icons/fi";

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  orderStatus: string;
  createdAt: string;
}

interface Stats {
  totalOrders: number;
  pendingOrders: number;
  todayRevenue: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0,
    pendingOrders: 0,
    todayRevenue: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      const allOrders: Order[] = data.orders || [];
      
      setOrders(allOrders.slice(0, 10)); // Last 10 orders

      // Calculate stats
      const today = new Date().toDateString();
      const todayOrders = allOrders.filter(
        (o) => new Date(o.createdAt).toDateString() === today
      );

      setStats({
        totalOrders: allOrders.length,
        pendingOrders: allOrders.filter((o) => o.orderStatus === "pending").length,
        todayRevenue: todayOrders.reduce((sum, o) => sum + o.total, 0),
        totalRevenue: allOrders.reduce((sum, o) => sum + o.total, 0),
      });
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      preparing: "bg-purple-100 text-purple-800",
      ready: "bg-green-100 text-green-800",
      "out-for-delivery": "bg-indigo-100 text-indigo-800",
      delivered: "bg-gray-100 text-gray-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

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
        <h2 className="text-3xl font-heading font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-600 mt-1">Overview of your restaurant performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={FiShoppingBag}
          title="Total Orders"
          value={stats.totalOrders}
          color="blue"
        />
        <StatCard
          icon={FiClock}
          title="Pending Orders"
          value={stats.pendingOrders}
          color="yellow"
        />
        <StatCard
          icon={FiDollarSign}
          title="Today's Revenue"
          value={`Rs. ${stats.todayRevenue}`}
          color="green"
        />
        <StatCard
          icon={FiTrendingUp}
          title="Total Revenue"
          value={`Rs. ${stats.totalRevenue}`}
          color="purple"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-heading font-bold text-gray-800">Recent Orders</h3>
          <a href="/admin/orders" className="text-primary-600 hover:text-primary-700 font-medium">
            View All →
          </a>
        </div>

        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Order #</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Total</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium">{order.orderNumber}</td>
                    <td className="py-3 px-4 text-sm">{order.customerName}</td>
                    <td className="py-3 px-4 text-sm font-semibold">Rs. {order.total}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <FiShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>No orders yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string | number;
  color: string;
}

function StatCard({ icon: Icon, title, value, color }: StatCardProps) {
  const colors: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    yellow: "bg-yellow-100 text-yellow-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
