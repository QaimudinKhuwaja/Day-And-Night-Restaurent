"use client";

import { useEffect, useState } from "react";
import { FiTrendingUp, FiDollarSign, FiShoppingBag, FiUsers, FiClock, FiArrowUp, FiArrowDown } from "react-icons/fi";

interface DailyStats {
  date: string;
  orders: number;
  revenue: number;
}

interface PopularItem {
  name: string;
  orders: number;
  revenue: number;
}

interface OrderStatusCount {
  pending: number;
  preparing: number;
  ready: number;
  delivered: number;
  cancelled: number;
}

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("7days");
  const [loading, setLoading] = useState(true);

  // Mock data - Replace with actual API calls
  const [stats, setStats] = useState({
    totalRevenue: 125750,
    totalOrders: 342,
    avgOrderValue: 368,
    totalCustomers: 198,
    revenueGrowth: 12.5,
    ordersGrowth: 8.3,
  });

  const [dailyStats, setDailyStats] = useState<DailyStats[]>([
    { date: "Mon", orders: 45, revenue: 18500 },
    { date: "Tue", orders: 52, revenue: 21300 },
    { date: "Wed", orders: 48, revenue: 19800 },
    { date: "Thu", orders: 61, revenue: 25200 },
    { date: "Fri", orders: 78, revenue: 32100 },
    { date: "Sat", orders: 85, revenue: 35000 },
    { date: "Sun", orders: 73, revenue: 30050 },
  ]);

  const [popularItems, setPopularItems] = useState<PopularItem[]>([
    { name: "Chicken Zinger Burger", orders: 89, revenue: 37380 },
    { name: "Pepperoni Pizza", orders: 76, revenue: 91200 },
    { name: "Cheesy Fries", orders: 65, revenue: 18200 },
    { name: "Mango Shake", orders: 58, revenue: 14500 },
    { name: "Chicken Tikka Pizza", orders: 54, revenue: 72900 },
  ]);

  const [orderStatus, setOrderStatus] = useState<OrderStatusCount>({
    pending: 12,
    preparing: 8,
    ready: 5,
    delivered: 315,
    cancelled: 2,
  });

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => setLoading(false), 1000);
  }, [timeRange]);

  const maxRevenue = Math.max(...dailyStats.map(d => d.revenue));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold text-gray-800">Analytics Dashboard</h2>
          <p className="text-gray-600 mt-1">Track your restaurant performance</p>
        </div>
        
        <div className="flex gap-2">
          {["7days", "30days", "3months", "1year"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {range === "7days" ? "Last 7 Days" : range === "30days" ? "Last 30 Days" : range === "3months" ? "3 Months" : "1 Year"}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          icon={FiDollarSign}
          title="Total Revenue"
          value={`Rs. ${stats.totalRevenue.toLocaleString()}`}
          growth={stats.revenueGrowth}
          color="green"
        />
        
        <MetricCard
          icon={FiShoppingBag}
          title="Total Orders"
          value={stats.totalOrders.toString()}
          growth={stats.ordersGrowth}
          color="blue"
        />
        
        <MetricCard
          icon={FiUsers}
          title="Total Customers"
          value={stats.totalCustomers.toString()}
          growth={5.2}
          color="purple"
        />
        
        <MetricCard
          icon={FiTrendingUp}
          title="Avg Order Value"
          value={`Rs. ${stats.avgOrderValue}`}
          growth={-2.1}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-heading font-bold text-gray-800">Revenue Overview</h3>
            <FiDollarSign className="text-primary-600 w-6 h-6" />
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2">
            {dailyStats.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg transition-all hover:from-primary-700 hover:to-primary-500 cursor-pointer relative group"
                  style={{ height: `${(day.revenue / maxRevenue) * 200}px` }}
                >
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Rs. {(day.revenue / 1000).toFixed(1)}k
                  </div>
                </div>
                <span className="text-xs text-gray-600 font-medium">{day.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-heading font-bold text-gray-800">Order Status</h3>
            <FiClock className="text-primary-600 w-6 h-6" />
          </div>
          
          <div className="space-y-4">
            <StatusItem label="Pending" count={orderStatus.pending} color="yellow" />
            <StatusItem label="Preparing" count={orderStatus.preparing} color="blue" />
            <StatusItem label="Ready" count={orderStatus.ready} color="purple" />
            <StatusItem label="Delivered" count={orderStatus.delivered} color="green" />
            <StatusItem label="Cancelled" count={orderStatus.cancelled} color="red" />
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completion Rate</span>
              <span className="text-lg font-bold text-green-600">
                {((orderStatus.delivered / (stats.totalOrders - orderStatus.cancelled)) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${((orderStatus.delivered / (stats.totalOrders - orderStatus.cancelled)) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Popular Items & Hourly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Popular Items */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-heading font-bold text-gray-800">Popular Items</h3>
            <FiTrendingUp className="text-primary-600 w-6 h-6" />
          </div>
          
          <div className="space-y-4">
            {popularItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? "bg-yellow-100 text-yellow-700" :
                    index === 1 ? "bg-gray-100 text-gray-700" :
                    index === 2 ? "bg-orange-100 text-orange-700" :
                    "bg-gray-50 text-gray-500"
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary-600">Rs. {(item.revenue / 1000).toFixed(1)}k</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-heading font-bold text-gray-800">Peak Hours</h3>
            <FiClock className="text-primary-600 w-6 h-6" />
          </div>
          
          <div className="space-y-3">
            <PeakHourItem time="12:00 PM - 2:00 PM" orders={89} percentage={95} isPeak={true} />
            <PeakHourItem time="7:00 PM - 9:00 PM" orders={76} percentage={85} isPeak={true} />
            <PeakHourItem time="1:00 PM - 3:00 PM" orders={54} percentage={60} isPeak={false} />
            <PeakHourItem time="8:00 PM - 10:00 PM" orders={45} percentage={50} isPeak={false} />
            <PeakHourItem time="11:00 AM - 1:00 PM" orders={32} percentage={35} isPeak={false} />
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <span className="font-bold">💡 Tip:</span> Your busiest hours are 12-2 PM and 7-9 PM. 
              Consider adding extra staff during these times!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
function MetricCard({ icon: Icon, title, value, growth, color }: any) {
  const colors: any = {
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center text-sm font-medium ${
          growth >= 0 ? "text-green-600" : "text-red-600"
        }`}>
          {growth >= 0 ? <FiArrowUp className="w-4 h-4 mr-1" /> : <FiArrowDown className="w-4 h-4 mr-1" />}
          {Math.abs(growth)}%
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );
}

// Status Item Component
function StatusItem({ label, count, color }: any) {
  const colors: any = {
    yellow: "bg-yellow-100 text-yellow-700 border-yellow-300",
    blue: "bg-blue-100 text-blue-700 border-blue-300",
    purple: "bg-purple-100 text-purple-700 border-purple-300",
    green: "bg-green-100 text-green-700 border-green-300",
    red: "bg-red-100 text-red-700 border-red-300",
  };

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border ${colors[color]}`}>
      <span className="font-medium">{label}</span>
      <span className="text-lg font-bold">{count}</span>
    </div>
  );
}

// Peak Hour Item Component
function PeakHourItem({ time, orders, percentage, isPeak }: any) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{time}</span>
        <span className="text-sm text-gray-600">{orders} orders</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all ${isPeak ? "bg-gradient-to-r from-red-500 to-orange-500" : "bg-primary-500"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
