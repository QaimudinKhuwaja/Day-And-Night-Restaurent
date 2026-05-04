"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FiCheckCircle, FiShoppingBag } from "react-icons/fi";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheckCircle className="w-12 h-12 text-green-600" />
        </div>

        {/* Title */}
        <h1 className="heading-2 text-gray-800 mb-4">Order Confirmed!</h1>

        {/* Order Number */}
        {orderNumber && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="text-2xl font-bold text-primary-600">{orderNumber}</p>
          </div>
        )}

        {/* Message */}
        <p className="text-gray-600 mb-8">
          Thank you for your order! We&apos;ve received your order and will start preparing it shortly.
          We&apos;ll contact you at your provided phone number when it&apos;s ready.
        </p>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/menu"
            className="btn-primary w-full block"
          >
            Order More
          </Link>
          <Link
            href="/"
            className="btn-outline w-full block"
          >
            Back to Home
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">Need help?</p>
          <a href="tel:+923001234567" className="text-primary-600 font-bold hover:text-primary-700">
            📞 +92 300 1234567
          </a>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccess() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
