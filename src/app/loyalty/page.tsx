"use client";

import { useState } from "react";
import { FiGift, FiStar, FiPercent, FiCalendar, FiAward } from "react-icons/fi";
import Link from "next/link";

export default function Loyalty() {
  const [points] = useState(2450); // Mock points

  const tiers = [
    {
      name: "Bronze",
      icon: FiAward,
      points: "0 - 999",
      benefits: ["5% off on all orders", "Birthday special offer", "Early access to new items"],
      color: "from-orange-400 to-orange-600",
    },
    {
      name: "Silver",
      icon: FiStar,
      points: "1,000 - 4,999",
      benefits: ["10% off on all orders", "Free delivery on orders above Rs. 1000", "Priority support", "Exclusive deals"],
      color: "from-gray-300 to-gray-500",
    },
    {
      name: "Gold",
      icon: FiAward,
      points: "5,000+",
      benefits: ["15% off on all orders", "Free delivery on all orders", "VIP customer support", "Exclusive events invites", "Special menu previews"],
      color: "from-yellow-400 to-yellow-600",
    },
  ];

  const rewards = [
    {
      title: "Free Burger",
      points: 500,
      icon: "🍔",
      description: "Get a free classic beef burger",
    },
    {
      title: "Free Pizza",
      points: 1000,
      icon: "🍕",
      description: "Get a free medium pizza",
    },
    {
      title: "20% Off",
      points: 750,
      icon: "🎉",
      description: "20% discount on your next order",
    },
    {
      title: "Free Delivery",
      points: 300,
      icon: "🚚",
      description: "Free delivery on your next order",
    },
    {
      title: "Free Shake",
      points: 400,
      icon: "🥤",
      description: "Get a free milkshake of your choice",
    },
    {
      title: "Rs. 500 Off",
      points: 1500,
      icon: "💰",
      description: "Rs. 500 off on orders above Rs. 2000",
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Sign Up",
      description: "Create your free loyalty account",
      icon: FiGift,
    },
    {
      step: 2,
      title: "Earn Points",
      description: "Get 10 points for every Rs. 100 spent",
      icon: FiPercent,
    },
    {
      step: 3,
      title: "Get Rewards",
      description: "Redeem points for free food and discounts",
      icon: FiAward,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-gradient-to-br from-primary-600 via-secondary-500 to-accent-500">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center px-4">
          <div className="flex justify-center mb-6">
            <FiGift className="w-20 h-20 text-white animate-bounce" />
          </div>
          <h1 className="heading-1 text-white mb-4">Loyalty Rewards Program</h1>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Earn points on every order and get amazing rewards! The more you order, the more you save.
          </p>
        </div>
      </section>

      {/* User Points Card */}
      <section className="section-padding -mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Points Balance</h2>
                <p className="text-gray-600">Keep ordering to earn more rewards!</p>
              </div>
              <div className="text-right">
                <p className="text-5xl font-bold text-primary-600">{points.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Points</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary-100 to-secondary-100 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress to Silver Tier</span>
                <span className="text-sm font-bold text-primary-600">75%</span>
              </div>
              <div className="w-full bg-white rounded-full h-4">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-4 rounded-full transition-all" style={{ width: "75%" }} />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                You need <span className="font-bold text-primary-600">550 more points</span> to reach Silver tier
              </p>
            </div>

            <div className="flex gap-4">
              <Link href="/menu" className="btn-primary flex-1 text-center">
                Order Now & Earn Points
              </Link>
              <button className="btn-outline flex-1">
                View Redemption History
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Start earning rewards in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary-600 mb-2">Step {item.step}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Catalog */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">Redeem Your Points</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our amazing rewards and make your points count
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="text-6xl text-center mb-4">{reward.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{reward.title}</h3>
                <p className="text-gray-600 mb-4">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-primary-600 font-bold">
                    <FiGift className="w-5 h-5 mr-2" />
                    {reward.points} Points
                  </div>
                  <button className="btn-primary text-sm py-2">
                    Redeem
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="section-padding bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Membership Tiers</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Unlock better rewards as you move up the tiers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier, index) => (
              <div key={index} className={`bg-gradient-to-br ${tier.color} rounded-2xl p-8 transform hover:scale-105 transition-transform`}>
                <div className="flex justify-center mb-4">
                  <tier.icon className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white text-center mb-2">{tier.name}</h3>
                <p className="text-white/80 text-center mb-6">{tier.points} Points</p>
                <ul className="space-y-3">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start">
                      <FiStar className="w-5 h-5 text-white mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-white">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Ready to Start Earning?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our loyalty program today and start earning rewards on every order!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors text-lg">
              Start Ordering Now
            </Link>
            <Link href="/contact" className="border-2 border-white hover:bg-white hover:text-primary-600 font-bold py-4 px-8 rounded-lg transition-colors text-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
