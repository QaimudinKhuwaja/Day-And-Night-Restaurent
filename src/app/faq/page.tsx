"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiMessageCircle } from "react-icons/fi";
import Link from "next/link";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: "Ordering",
    question: "How do I place an order online?",
    answer: "Simply browse our menu, add items to your cart, proceed to checkout, fill in your delivery details, and choose your payment method. You'll receive an order confirmation with an estimated delivery time.",
  },
  {
    category: "Ordering",
    question: "Can I modify my order after placing it?",
    answer: "You can modify your order within 2 minutes of placing it by contacting us at +92 300 1234567. After that, the order goes into preparation and cannot be modified.",
  },
  {
    category: "Ordering",
    question: "What are the minimum order requirements?",
    answer: "The minimum order amount is Rs. 200 for delivery. For pickup orders, there is no minimum requirement.",
  },
  {
    category: "Delivery",
    question: "What are your delivery charges?",
    answer: "Our standard delivery fee is Rs. 100. However, orders above Rs. 1500 qualify for FREE delivery!",
  },
  {
    category: "Delivery",
    question: "How long does delivery take?",
    answer: "Delivery typically takes 30-45 minutes depending on your location and order volume. You'll receive real-time updates on your order status.",
  },
  {
    category: "Delivery",
    question: "Which areas do you deliver to?",
    answer: "We currently deliver to all areas within Gambat City. For specific locations, please enter your address at checkout to verify delivery availability.",
  },
  {
    category: "Payment",
    question: "What payment methods do you accept?",
    answer: "We accept Cash on Delivery, Card payments, and Mobile Wallet payments (JazzCash, Easypaisa).",
  },
  {
    category: "Payment",
    question: "Is online payment secure?",
    answer: "Yes! We use secure payment gateways with SSL encryption. We never store your card details on our servers.",
  },
  {
    category: "Payment",
    question: "Can I get a refund?",
    answer: "Yes, if there's an issue with your order, contact us immediately. We offer full refunds or replacement for incorrect or unsatisfactory orders.",
  },
  {
    category: "Menu & Food",
    question: "Do you have vegetarian options?",
    answer: "Yes! We have a variety of vegetarian options including veggie burgers, margherita pizza, fries, and desserts. Look for the 🥬 Veg badge on menu items.",
  },
  {
    category: "Menu & Food",
    question: "Can I customize my order?",
    answer: "Yes! You can add special instructions for each item (e.g., less spicy, extra napkins, no onions) in the 'Special Instructions' field during checkout.",
  },
  {
    category: "Menu & Food",
    question: "Do you provide nutritional information?",
    answer: "Yes, nutritional information including calories is available for most menu items. Click on any item to see detailed information.",
  },
  {
    category: "Loyalty Program",
    question: "How do I join the loyalty program?",
    answer: "You're automatically enrolled when you create an account! Start earning 10 points for every Rs. 100 spent.",
  },
  {
    category: "Loyalty Program",
    question: "How can I redeem my points?",
    answer: "Go to the Loyalty page, browse available rewards, and click 'Redeem' on your chosen reward. Points will be deducted from your account instantly.",
  },
  {
    category: "Loyalty Program",
    question: "Do my points expire?",
    answer: "Points remain valid for 12 months from the date they're earned. Stay active to keep your points valid!",
  },
  {
    category: "Contact & Support",
    question: "How can I contact customer support?",
    answer: "You can reach us at +92 300 1234567, email us at info@dayandnightgambat.com, or use the contact form on our website.",
  },
  {
    category: "Contact & Support",
    question: "What are your business hours?",
    answer: "We're open Monday-Thursday: 11 AM - 11 PM, Friday-Saturday: 11 AM - 12 AM, Sunday: 11 AM - 11 PM.",
  },
  {
    category: "Contact & Support",
    question: "Where are you located?",
    answer: "We're located at Bhittai Chowk, Gambat, Sindh, Pakistan. Visit us for dine-in or quick pickup!",
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = ["All", ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = activeCategory === "All" 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-500">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center px-4">
          <div className="flex justify-center mb-6">
            <FiMessageCircle className="w-16 h-16 text-white" />
          </div>
          <h1 className="heading-1 text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Find answers to common questions about our services, delivery, and more
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-primary-600 text-white shadow-lg transform scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQs List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-gray-800 pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <FiChevronUp className="w-6 h-6 text-primary-600 flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4 pt-2">
                    <div className="bg-primary-50 rounded-lg p-4">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-gradient-to-br from-gray-900 to-gray-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 opacity-90">
            Can&apos;t find the answer you&apos;re looking for? We&apos;re here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="tel:+923001234567"
              className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors text-lg flex items-center justify-center"
            >
              📞 +92 300 1234567
            </a>
            <Link
              href="/contact"
              className="border-2 border-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-lg transition-colors text-lg"
            >
              Contact Us
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/10 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-2">📍 Visit Us</h3>
              <p className="text-gray-300">Bhittai Chowk, Gambat, Sindh</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-2">📧 Email Us</h3>
              <p className="text-gray-300">info@dayandnightgambat.com</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-2">🕐 Opening Hours</h3>
              <p className="text-gray-300">11:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
