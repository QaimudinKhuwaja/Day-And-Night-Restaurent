"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export interface OrderFormData {
  name: string;
  phone: string;
  address: string;
  deliveryType: "delivery" | "pickup";
  paymentMethod: "cash" | "card" | "mobile";
  notes?: string;
}

const OrderForm = () => {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    phone: "",
    address: "",
    deliveryType: "delivery",
    paymentMethod: "cash",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<OrderFormData>>({});

  const deliveryFee = formData.deliveryType === "delivery" ? 100 : 0;
  const totalPrice = getTotalPrice() + deliveryFee;

  const validateForm = () => {
    const newErrors: Partial<OrderFormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (formData.deliveryType === "delivery" && !formData.address.trim()) {
      newErrors.address = "Address is required for delivery";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || items.length === 0) return;

    setLoading(true);

    try {
      const orderData = {
        customerInfo: {
          name: formData.name,
          phone: formData.phone,
          email: `${formData.name.replace(/\s+/g, "").toLowerCase()}@example.com`,
        },
        items: items.map((item) => ({
          menuItem: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          customizations: [],
          notes: item.notes || "",
        })),
        orderType: formData.deliveryType,
        deliveryAddress: formData.deliveryType === "delivery" ? {
          street: formData.address,
          area: "Gambat",
          city: "Gambat",
          landmarks: "",
        } : undefined,
        paymentMethod: formData.paymentMethod,
        specialInstructions: formData.notes,
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        const data = await res.json();
        clearCart();
        // Redirect to success page with order number
        router.push(`/order/success?orderNumber=${data.order.orderNumber}`);
      } else {
        const error = await res.json();
        alert("Error placing order: " + (error.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof OrderFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Your cart is empty.</p>
        <a href="/menu" className="btn-primary mt-4 inline-block">
          Browse Menu
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Details */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="heading-3 text-gray-800 mb-4">Customer Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.phone ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="0300 1234567"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
            Delivery Address {formData.deliveryType === "delivery" && "*"}
          </label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              errors.address ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your complete address"
            disabled={formData.deliveryType === "pickup"}
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
        </div>
      </div>

      {/* Delivery Type */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="heading-3 text-gray-800 mb-4">Order Type</h3>
        <div className="grid grid-cols-2 gap-4">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="deliveryType"
              value="delivery"
              checked={formData.deliveryType === "delivery"}
              onChange={handleChange}
              className="sr-only"
            />
            <div
              className={`p-4 border-2 rounded-lg text-center transition-all ${
                formData.deliveryType === "delivery"
                  ? "border-primary-600 bg-primary-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <p className="font-bold text-gray-800">Delivery</p>
              <p className="text-sm text-gray-500">Rs. 100 fee</p>
            </div>
          </label>
          <label className="cursor-pointer">
            <input
              type="radio"
              name="deliveryType"
              value="pickup"
              checked={formData.deliveryType === "pickup"}
              onChange={handleChange}
              className="sr-only"
            />
            <div
              className={`p-4 border-2 rounded-lg text-center transition-all ${
                formData.deliveryType === "pickup"
                  ? "border-primary-600 bg-primary-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <p className="font-bold text-gray-800">Pickup</p>
              <p className="text-sm text-gray-500">Free</p>
            </div>
          </label>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="heading-3 text-gray-800 mb-4">Payment Method</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: "cash", label: "Cash" },
            { value: "card", label: "Card" },
            { value: "mobile", label: "Mobile Wallet" },
          ].map((method) => (
            <label key={method.value} className="cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value={method.value}
                checked={formData.paymentMethod === method.value}
                onChange={handleChange}
                className="sr-only"
              />
              <div
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  formData.paymentMethod === method.value
                    ? "border-primary-600 bg-primary-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <p className="font-medium text-gray-800">{method.label}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Additional Notes */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="heading-3 text-gray-800 mb-4">Additional Notes</h3>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Any special instructions for your order? (e.g., less spicy, extra napkins)"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Placing Order..." : `Place Order - Rs. ${totalPrice}`}
      </button>
    </form>
  );
};

export default OrderForm;
