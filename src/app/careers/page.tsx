"use client";

import { useState } from "react";
import { FiBriefcase, FiMapPin, FiClock, FiDollarSign, FiSend } from "react-icons/fi";
import Link from "next/link";

interface Job {
  id: number;
  title: string;
  department: string;
  type: string;
  salary: string;
  location: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Restaurant Manager",
    department: "Management",
    type: "Full-time",
    salary: "Rs. 50,000 - 70,000",
    location: "Gambat",
    description: "We're looking for an experienced restaurant manager to oversee daily operations, manage staff, and ensure excellent customer service.",
    requirements: [
      "3+ years of restaurant management experience",
      "Strong leadership and communication skills",
      "Ability to work in a fast-paced environment",
      "Customer service oriented",
    ],
    benefits: [
      "Competitive salary",
      "Performance bonuses",
      "Health insurance",
      "Career growth opportunities",
    ],
  },
  {
    id: 2,
    title: "Head Chef",
    department: "Kitchen",
    type: "Full-time",
    salary: "Rs. 45,000 - 60,000",
    location: "Gambat",
    description: "Seeking a creative and skilled head chef to lead our kitchen team, develop new menu items, and maintain food quality standards.",
    requirements: [
      "5+ years of cooking experience",
      "Experience in fast-food or casual dining",
      "Knowledge of food safety regulations",
      "Creative and passionate about food",
    ],
    benefits: [
      "Competitive salary",
      "Creative freedom",
      "Training opportunities",
      "Meal allowances",
    ],
  },
  {
    id: 3,
    title: "Delivery Rider",
    department: "Delivery",
    type: "Full-time / Part-time",
    salary: "Rs. 25,000 - 35,000 + Tips",
    location: "Gambat",
    description: "Looking for reliable delivery riders to ensure timely and safe delivery of orders to our customers.",
    requirements: [
      "Valid motorcycle license",
      "Own motorcycle",
      "Good knowledge of Gambat city",
      "Smartphone for delivery app",
    ],
    benefits: [
      "Flexible shifts",
      "Fuel allowance",
      "Tips",
      "Performance incentives",
    ],
  },
  {
    id: 4,
    title: "Cashier",
    department: "Front of House",
    type: "Full-time / Part-time",
    salary: "Rs. 20,000 - 30,000",
    location: "Gambat",
    description: "We need friendly and efficient cashiers to handle customer orders, payments, and provide excellent service.",
    requirements: [
      "High school education",
      "Basic math skills",
      "Good communication skills",
      "Customer service oriented",
    ],
    benefits: [
      "Flexible hours",
      "Training provided",
      "Career advancement",
      "Employee discounts",
    ],
  },
  {
    id: 5,
    title: "Kitchen Staff",
    department: "Kitchen",
    type: "Full-time / Part-time",
    salary: "Rs. 18,000 - 25,000",
    location: "Gambat",
    description: "Join our kitchen team as a kitchen helper. You'll assist in food preparation, maintain cleanliness, and support the chefs.",
    requirements: [
      "No experience required (training provided)",
      "Ability to work in a team",
      "Physical stamina",
      "Hygiene conscious",
    ],
    benefits: [
      "On-the-job training",
      "Flexible shifts",
      "Meal provided",
      "Growth opportunities",
    ],
  },
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicationSent, setApplicationSent] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSent(true);
    setTimeout(() => {
      setShowApplyForm(false);
      setApplicationSent(false);
      setSelectedJob(null);
    }, 3000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-gradient-to-br from-primary-600 via-secondary-500 to-accent-500">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center px-4">
          <div className="flex justify-center mb-6">
            <FiBriefcase className="w-20 h-20 text-white animate-bounce" />
          </div>
          <h1 className="heading-1 text-white mb-4">Join Our Team</h1>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Be part of the Day & Night family! We&apos;re always looking for passionate individuals to join our growing team.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">Why Work at Day & Night?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer more than just a job – we offer a career with growth opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "🚀", title: "Career Growth", desc: "Advance your career with us" },
              { icon: "💰", title: "Competitive Pay", desc: "Best salaries in town" },
              { icon: "🎓", title: "Training", desc: "Learn and develop skills" },
              { icon: "🎉", title: "Great Culture", desc: "Fun work environment" },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gray-800 mb-4">Current Openings</h2>
            <p className="text-gray-600">
              We have {jobs.length} positions available
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedJob(job)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{job.title}</h3>
                    <p className="text-sm text-gray-500">{job.department}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                    job.type.includes("Full") ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                  }`}>
                    {job.type}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <FiMapPin className="w-4 h-4 mr-2" />
                    {job.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FiDollarSign className="w-4 h-4 mr-2" />
                    {job.salary}
                  </div>
                </div>

                <button className="w-full btn-primary">
                  View Details & Apply
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Detail Modal */}
      {selectedJob && !showApplyForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedJob.title}</h2>
                <p className="text-gray-500">{selectedJob.department} • {selectedJob.type}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiSend className="w-6 h-6 rotate-45" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <FiMapPin className="w-6 h-6 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-bold text-gray-800">{selectedJob.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <FiClock className="w-6 h-6 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <p className="font-bold text-gray-800">{selectedJob.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <FiDollarSign className="w-6 h-6 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-500">Salary</p>
                    <p className="font-bold text-gray-800">{selectedJob.salary}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">Job Description</h3>
                <p className="text-gray-600">{selectedJob.description}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">Requirements</h3>
                <ul className="space-y-2">
                  {selectedJob.requirements.map((req, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary-600 mr-2">✓</span>
                      <span className="text-gray-600">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">Benefits</h3>
                <ul className="space-y-2">
                  {selectedJob.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-6 border-t">
                <button
                  onClick={() => setShowApplyForm(true)}
                  className="flex-1 btn-primary text-lg"
                >
                  Apply Now
                </button>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 btn-outline text-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal */}
      {showApplyForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Apply for {selectedJob?.title}</h2>
            </div>

            {applicationSent ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Application Sent!</h3>
                <p className="text-gray-600">We&apos;ll review your application and get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience *</label>
                  <textarea required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" placeholder="Tell us about your relevant experience..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Why do you want to work here? *</label>
                  <textarea required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="submit" className="flex-1 btn-primary text-lg">Submit Application</button>
                  <button type="button" onClick={() => setShowApplyForm(false)} className="flex-1 btn-outline text-lg">Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-secondary-500 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 mb-6">Don&apos;t See Your Role?</h2>
          <p className="text-xl mb-8 opacity-90">
            We&apos;re always looking for talented people! Send us your resume and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Link href="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors text-lg inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
