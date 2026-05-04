"use client";

import { useEffect, useState } from "react";
import { FiStar, FiCheck, FiX, FiMessageSquare, FiTrash2 } from "react-icons/fi";

interface Review {
  id: string;
  customerName: string;
  customerEmail: string;
  menuItem: string;
  rating: number;
  comment: string;
  date: string;
  isApproved: boolean;
  reply?: string;
}

export default function AdminReviews() {
  const [filter, setFilter] = useState("all");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  // Mock data - Replace with API call
  useEffect(() => {
    setTimeout(() => {
      setReviews([
        {
          id: "1",
          customerName: "Ahmed Khan",
          customerEmail: "ahmed@example.com",
          menuItem: "Chicken Zinger Burger",
          rating: 5,
          comment: "Best burger in Gambat! The chicken is so crispy and juicy. Highly recommended!",
          date: "2024-04-01",
          isApproved: true,
          reply: "Thank you so much for your kind words! We're thrilled you enjoyed it!",
        },
        {
          id: "2",
          customerName: "Fatima Ali",
          customerEmail: "fatima@example.com",
          menuItem: "Pepperoni Pizza",
          rating: 5,
          comment: "Amazing pizza! The cheese was perfectly melted and the crust was crispy.",
          date: "2024-03-31",
          isApproved: true,
        },
        {
          id: "3",
          customerName: "Hassan Raza",
          customerEmail: "hassan@example.com",
          menuItem: "Cheesy Fries",
          rating: 4,
          comment: "Really good fries but could use a bit more cheese. Overall great taste!",
          date: "2024-03-30",
          isApproved: true,
        },
        {
          id: "4",
          customerName: "Ayesha Malik",
          customerEmail: "ayesha@example.com",
          menuItem: "Mango Shake",
          rating: 5,
          comment: "The mango shake is absolutely delicious! Real mango taste, not artificial.",
          date: "2024-03-29",
          isApproved: false,
        },
        {
          id: "5",
          customerName: "Usman Ahmed",
          customerEmail: "usman@example.com",
          menuItem: "BBQ Chicken Pizza",
          rating: 3,
          comment: "Pizza was okay but delivery took longer than expected. Taste was good though.",
          date: "2024-03-28",
          isApproved: false,
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const filteredReviews = reviews.filter((review) => {
    if (filter === "all") return true;
    if (filter === "approved") return review.isApproved;
    if (filter === "pending") return !review.isApproved;
    return true;
  });

  const handleApprove = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, isApproved: true } : r));
  };

  const handleReject = (id: string) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  const handleReply = (id: string) => {
    if (replyText.trim()) {
      setReviews(reviews.map(r => r.id === id ? { ...r, reply: replyText } : r));
      setReplyingTo(null);
      setReplyText("");
    }
  };

  const getRatingStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <FiStar
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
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
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold text-gray-800">Customer Reviews</h2>
            <p className="text-gray-600 mt-1">Manage and respond to customer feedback</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white px-6 py-3 rounded-xl shadow-lg">
              <p className="text-sm text-gray-600">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-800">{reviews.length}</p>
            </div>
            <div className="bg-white px-6 py-3 rounded-xl shadow-lg">
              <p className="text-sm text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-yellow-500">
                {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)} ⭐
              </p>
            </div>
            <div className="bg-white px-6 py-3 rounded-xl shadow-lg">
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-orange-500">{reviews.filter(r => !r.isApproved).length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex gap-2">
          {[
            { value: "all", label: "All Reviews" },
            { value: "approved", label: "Approved" },
            { value: "pending", label: "Pending" },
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

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    {review.customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{review.customerName}</h4>
                    <p className="text-sm text-gray-500">{review.customerEmail}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex">{getRatingStars(review.rating)}</div>
                  <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-primary-600 font-medium mb-2">
                  Ordered: {review.menuItem}
                </p>
                <p className="text-gray-700">{review.comment}</p>
              </div>

              {/* Reply Section */}
              {review.reply ? (
                <div className="bg-gray-50 rounded-lg p-4 ml-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FiMessageSquare className="text-primary-600 w-4 h-4" />
                    <span className="text-sm font-medium text-gray-700">Your Reply</span>
                  </div>
                  <p className="text-gray-600">{review.reply}</p>
                </div>
              ) : replyingTo === review.id ? (
                <div className="bg-gray-50 rounded-lg p-4 ml-4">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write your reply..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 mb-3"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReply(review.id)}
                      className="btn-primary text-sm py-2"
                    >
                      Post Reply
                    </button>
                    <button
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyText("");
                      }}
                      className="btn-outline text-sm py-2"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Actions */}
              <div className="flex justify-between items-center mt-4 pt-4 border-t">
                <div className="flex gap-2">
                  {!review.isApproved && (
                    <>
                      <button
                        onClick={() => handleApprove(review.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                      >
                        <FiCheck className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(review.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <FiX className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                  {!review.reply && (
                    <button
                      onClick={() => setReplyingTo(review.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      <FiMessageSquare className="w-4 h-4" />
                      Reply
                    </button>
                  )}
                </div>
                
                <button
                  onClick={() => handleReject(review.id)}
                  className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-red-600 transition-colors"
                >
                  <FiTrash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <FiMessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg">No reviews found</p>
          </div>
        )}
      </div>
    </div>
  );
}
