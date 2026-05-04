"use client";

import { useEffect, useState } from "react";
import { FiSave, FiBell, FiTruck, FiClock, FiDollarSign, FiMapPin, FiPhone, FiMail, FiGlobe, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

interface RestaurantSettings {
  name: string;
  tagline: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  website: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  twitter: string;
}

interface OpeningHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

interface DeliverySettings {
  isEnabled: boolean;
  fee: number;
  freeDeliveryAbove: number;
  areas: string;
  estimatedTime: number;
}

interface OrderSettings {
  isAcceptingOrders: boolean;
  autoAccept: boolean;
  minOrderAmount: number;
  maxOrdersPerHour: number;
  preparationTime: number;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  newOrderSound: boolean;
  orderReadyAlert: boolean;
}

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // General Settings
  const [restaurant, setRestaurant] = useState<RestaurantSettings>({
    name: "Day and Night",
    tagline: "Delicious Fast Food Delivered Fast!",
    address: "Bhittai Chowk, Gambat",
    city: "Gambat",
    phone: "+92 300 1234567",
    email: "info@dayandnightgambat.com",
    website: "www.dayandnightgambat.com",
    facebook: "",
    instagram: "",
    tiktok: "",
    twitter: "",
  });

  // Opening Hours
  const [hours, setHours] = useState<Record<string, OpeningHours>>({
    monday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
    tuesday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
    wednesday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
    thursday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
    friday: { isOpen: true, openTime: "11:00", closeTime: "00:00" },
    saturday: { isOpen: true, openTime: "11:00", closeTime: "00:00" },
    sunday: { isOpen: true, openTime: "11:00", closeTime: "23:00" },
  });

  // Delivery Settings
  const [delivery, setDelivery] = useState<DeliverySettings>({
    isEnabled: true,
    fee: 100,
    freeDeliveryAbove: 1500,
    areas: "Gambat City",
    estimatedTime: 30,
  });

  // Order Settings
  const [orders, setOrders] = useState<OrderSettings>({
    isAcceptingOrders: true,
    autoAccept: false,
    minOrderAmount: 200,
    maxOrdersPerHour: 20,
    preparationTime: 15,
  });

  // Notification Settings
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    newOrderSound: true,
    orderReadyAlert: true,
  });

  const tabs = [
    { id: "general", label: "General", icon: FiGlobe },
    { id: "hours", label: "Opening Hours", icon: FiClock },
    { id: "delivery", label: "Delivery", icon: FiTruck },
    { id: "orders", label: "Orders", icon: FiDollarSign },
    { id: "notifications", label: "Notifications", icon: FiBell },
  ];

  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    
    // TODO: Save to database
    console.log("Saving settings:", {
      restaurant,
      hours,
      delivery,
      orders,
      notifications,
    });
  };

  const updateHours = (day: string, field: keyof OpeningHours, value: any) => {
    setHours(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold text-gray-800">Settings</h2>
        <p className="text-gray-600 mt-1">Manage your restaurant settings and preferences</p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Settings saved successfully!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-primary-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <tab.icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={loading}
              className="w-full mt-6 btn-primary flex items-center justify-center"
            >
              <FiSave className="w-5 h-5 mr-2" />
              {loading ? "Saving..." : "Save All Changes"}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-lg p-6">
            {/* General Settings */}
            {activeTab === "general" && (
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">General Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FiGlobe className="inline w-4 h-4 mr-1" />
                      Restaurant Name
                    </label>
                    <input
                      type="text"
                      value={restaurant.name}
                      onChange={(e) => setRestaurant({ ...restaurant, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={restaurant.tagline}
                      onChange={(e) => setRestaurant({ ...restaurant, tagline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="Your restaurant tagline"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FiMapPin className="inline w-4 h-4 mr-1" />
                      Address
                    </label>
                    <input
                      type="text"
                      value={restaurant.address}
                      onChange={(e) => setRestaurant({ ...restaurant, address: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={restaurant.city}
                      onChange={(e) => setRestaurant({ ...restaurant, city: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FiPhone className="inline w-4 h-4 mr-1" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={restaurant.phone}
                      onChange={(e) => setRestaurant({ ...restaurant, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FiMail className="inline w-4 h-4 mr-1" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={restaurant.email}
                      onChange={(e) => setRestaurant({ ...restaurant, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Website
                    </label>
                    <input
                      type="text"
                      value={restaurant.website}
                      onChange={(e) => setRestaurant({ ...restaurant, website: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="www.example.com"
                    />
                  </div>
                </div>

                {/* Social Media */}
                <div className="mt-8">
                  <h4 className="font-bold text-gray-800 mb-4">Social Media Links</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2">
                      <FiFacebook className="w-5 h-5 text-blue-600 mr-3" />
                      <input
                        type="text"
                        value={restaurant.facebook}
                        onChange={(e) => setRestaurant({ ...restaurant, facebook: e.target.value })}
                        className="flex-1 outline-none"
                        placeholder="Facebook page URL"
                      />
                    </div>

                    <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2">
                      <FiInstagram className="w-5 h-5 text-pink-600 mr-3" />
                      <input
                        type="text"
                        value={restaurant.instagram}
                        onChange={(e) => setRestaurant({ ...restaurant, instagram: e.target.value })}
                        className="flex-1 outline-none"
                        placeholder="Instagram profile URL"
                      />
                    </div>

                    <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2">
                      <FaTiktok className="w-5 h-5 text-black mr-3" />
                      <input
                        type="text"
                        value={restaurant.tiktok}
                        onChange={(e) => setRestaurant({ ...restaurant, tiktok: e.target.value })}
                        className="flex-1 outline-none"
                        placeholder="TikTok profile URL"
                      />
                    </div>

                    <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2">
                      <FiTwitter className="w-5 h-5 text-blue-400 mr-3" />
                      <input
                        type="text"
                        value={restaurant.twitter}
                        onChange={(e) => setRestaurant({ ...restaurant, twitter: e.target.value })}
                        className="flex-1 outline-none"
                        placeholder="Twitter profile URL"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Opening Hours */}
            {activeTab === "hours" && (
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">Opening Hours</h3>
                
                <div className="space-y-4">
                  {Object.entries(hours).map(([day, schedule]) => (
                    <div key={day} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-32 font-medium text-gray-700 capitalize">{day}</div>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={schedule.isOpen}
                          onChange={(e) => updateHours(day, "isOpen", e.target.checked)}
                          className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm text-gray-600">Open</span>
                      </label>

                      {schedule.isOpen && (
                        <>
                          <div className="flex items-center gap-2">
                            <input
                              type="time"
                              value={schedule.openTime}
                              onChange={(e) => updateHours(day, "openTime", e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                            <span className="text-gray-600">to</span>
                            <input
                              type="time"
                              value={schedule.closeTime}
                              onChange={(e) => updateHours(day, "closeTime", e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>
                        </>
                      )}

                      {!schedule.isOpen && (
                        <span className="text-sm text-gray-400 italic">Closed</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Settings */}
            {activeTab === "delivery" && (
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">Delivery Settings</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center mb-4">
                      <input
                        type="checkbox"
                        checked={delivery.isEnabled}
                        onChange={(e) => setDelivery({ ...delivery, isEnabled: e.target.checked })}
                        className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="ml-3 text-gray-700 font-medium">Enable Delivery Service</span>
                    </label>
                  </div>

                  {delivery.isEnabled && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FiTruck className="inline w-4 h-4 mr-1" />
                            Delivery Fee (Rs.)
                          </label>
                          <input
                            type="number"
                            value={delivery.fee}
                            onChange={(e) => setDelivery({ ...delivery, fee: parseInt(e.target.value) || 0 })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Free Delivery Above (Rs.)
                          </label>
                          <input
                            type="number"
                            value={delivery.freeDeliveryAbove}
                            onChange={(e) => setDelivery({ ...delivery, freeDeliveryAbove: parseInt(e.target.value) || 0 })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          />
                          <p className="text-xs text-gray-500 mt-1">Orders above this amount get free delivery</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FiClock className="inline w-4 h-4 mr-1" />
                            Estimated Delivery Time (minutes)
                          </label>
                          <input
                            type="number"
                            value={delivery.estimatedTime}
                            onChange={(e) => setDelivery({ ...delivery, estimatedTime: parseInt(e.target.value) || 0 })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FiMapPin className="inline w-4 h-4 mr-1" />
                            Delivery Areas
                          </label>
                          <input
                            type="text"
                            value={delivery.areas}
                            onChange={(e) => setDelivery({ ...delivery, areas: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            placeholder="e.g., Gambat City"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Order Settings */}
            {activeTab === "orders" && (
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">Order Settings</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center mb-4">
                      <input
                        type="checkbox"
                        checked={orders.isAcceptingOrders}
                        onChange={(e) => setOrders({ ...orders, isAcceptingOrders: e.target.checked })}
                        className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="ml-3 text-gray-700 font-medium">Accepting New Orders</span>
                    </label>
                    <p className="text-sm text-gray-500 ml-8">
                      Uncheck this to temporarily pause orders (e.g., during busy hours or holidays)
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FiDollarSign className="inline w-4 h-4 mr-1" />
                        Minimum Order Amount (Rs.)
                      </label>
                      <input
                        type="number"
                        value={orders.minOrderAmount}
                        onChange={(e) => setOrders({ ...orders, minOrderAmount: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Minimum amount required to place an order</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Max Orders Per Hour
                      </label>
                      <input
                        type="number"
                        value={orders.maxOrdersPerHour}
                        onChange={(e) => setOrders({ ...orders, maxOrdersPerHour: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Limit orders to manage kitchen capacity</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FiClock className="inline w-4 h-4 mr-1" />
                        Preparation Time (minutes)
                      </label>
                      <input
                        type="number"
                        value={orders.preparationTime}
                        onChange={(e) => setOrders({ ...orders, preparationTime: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Average time to prepare an order</p>
                    </div>

                    <div>
                      <label className="flex items-center mt-6">
                        <input
                          type="checkbox"
                          checked={orders.autoAccept}
                          onChange={(e) => setOrders({ ...orders, autoAccept: e.target.checked })}
                          className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <span className="ml-3 text-gray-700 font-medium">Auto-accept Orders</span>
                      </label>
                      <p className="text-sm text-gray-500 ml-8 mt-1">
                        Automatically accept new orders without manual confirmation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">Notification Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FiBell className="w-5 h-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-800">Email Notifications</p>
                        <p className="text-sm text-gray-500">Receive order notifications via email</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.emailNotifications}
                        onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FiPhone className="w-5 h-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-800">SMS Notifications</p>
                        <p className="text-sm text-gray-500">Receive order notifications via SMS</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.smsNotifications}
                        onChange={(e) => setNotifications({ ...notifications, smsNotifications: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FiBell className="w-5 h-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-800">New Order Sound</p>
                        <p className="text-sm text-gray-500">Play sound when new order arrives</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.newOrderSound}
                        onChange={(e) => setNotifications({ ...notifications, newOrderSound: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FiBell className="w-5 h-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-800">Order Ready Alert</p>
                        <p className="text-sm text-gray-500">Notify when order is ready for pickup/delivery</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.orderReadyAlert}
                        onChange={(e) => setNotifications({ ...notifications, orderReadyAlert: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
