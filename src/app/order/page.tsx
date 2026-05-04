"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import OrderForm, { OrderFormData } from "@/components/OrderForm";

export default function Order() {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } =
    useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const deliveryFee = 100;
  const subtotal = getTotalPrice();
  const total = subtotal + (showCheckout ? deliveryFee : 0);

  const handleCheckout = (formData: OrderFormData) => {
    // Simulate order submission
    const orderNum = `DN${Date.now().toString().slice(-6)}`;
    setOrderNumber(orderNum);
    setOrderConfirmed(true);
    clearCart();
  };

  if (orderConfirmed) {
    return (
      <div className="section-padding">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="heading-1 text-gray-800 mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-2">
            Thank you for your order
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Order Number: <span className="font-bold">{orderNumber}</span>
          </p>
          <p className="text-gray-600 mb-8">
            Your order is being prepared. We&apos;ll contact you soon at your
            provided phone number.
          </p>
          <a href="/" className="btn-primary inline-block">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  if (items.length === 0 && !showCheckout) {
    return (
      <div className="section-padding">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h1 className="heading-1 text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <a href="/menu" className="btn-primary inline-block">
            Browse Menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="heading-1 text-gray-800 mb-8 text-center">
          {showCheckout ? "Checkout" : "Your Order"}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items or Checkout Form */}
          <div className="lg:col-span-2">
            {showCheckout ? (
              <OrderForm />
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="heading-3 text-gray-800 mb-6">Cart Items</h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border-b pb-4 last:border-0"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={80}
                            height={80}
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
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <p className="text-primary-600 font-semibold">
                          Rs. {item.price}
                        </p>
                        {item.notes && (
                          <p className="text-sm text-gray-500">
                            Note: {item.notes}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                        >
                          <FiMinus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="heading-3 text-gray-800 mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal}</span>
                </div>
                {showCheckout && (
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>Rs. {deliveryFee}</span>
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary-600">
                    Rs. {showCheckout ? total : subtotal}
                  </span>
                </div>
              </div>
              {!showCheckout ? (
                <button
                  onClick={() => setShowCheckout(true)}
                  className="w-full btn-primary text-lg"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full btn-outline text-lg"
                >
                  Back to Cart
                </button>
              )}
              <a
                href="/menu"
                className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4"
              >
                Continue Shopping
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
