"use client";

import React, { useState } from "react";
import { Star, Award, MessageSquare, Quote, Heart, Send } from "lucide-react";
import { toast } from "@/components/ToastNotification";

interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  date: string;
  likes: number;
}

export default function ReviewsPage() {
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [likedReviews, setLikedReviews] = useState<string[]>([]);
  
  // Dynamic form state
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: "r1",
      name: "Anurag Sharma",
      role: "Navsari Food Blogger",
      text: "Pizza Zone is a game-changer in Navsari! The Seven Cheese Pizza has the most spectacular cheese pull I have ever seen. Absolute perfection in every bite, and the delivery is incredibly fast!",
      rating: 5,
      date: "May 18, 2026",
      likes: 42,
    },
    {
      id: "r2",
      name: "Priyanka Patel",
      role: "Local Diner",
      text: "The Paneer Tikka Butter Masala Pizza is to die for! As someone who loves spicy Indian fusion, this hit all the right notes. Plus, their Jain menu makes family dinners so much easier!",
      rating: 5,
      date: "May 14, 2026",
      likes: 28,
    },
    {
      id: "r3",
      name: "Chef Rajan Mehta",
      role: "Gastronomy Expert",
      text: "Highly impressed by their wood-fired crust. The bubble structure and leopard spots on the Margherita are indicators of true low-temp fermentation. Outstanding craftsmanship!",
      rating: 5,
      date: "May 09, 2026",
      likes: 31,
    },
    {
      id: "r4",
      name: "Karan Desai",
      role: "Regular Customer",
      text: "Amazing Mac N Cheese and Cheesy Loaded Fries! We order every weekend for our movie nights. The food is always steaming hot, and the WhatsApp ordering is super convenient.",
      rating: 4,
      date: "May 02, 2026",
      likes: 12,
    },
  ]);

  const handleLike = (id: string) => {
    if (likedReviews.includes(id)) {
      setLikedReviews((prev) => prev.filter((item) => item !== id));
      setLikesState((prev) => ({ ...prev, [id]: (prev[id] || 0) - 1 }));
    } else {
      setLikedReviews((prev) => [...prev, id]);
      setLikesState((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
      toast("Review liked! Thanks for your feedback.", "success");
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      toast("Please fill in all required fields!", "error");
      return;
    }

    const newReview: Review = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      role: role.trim() || "Local Pizza Lover",
      text,
      rating,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      likes: 0,
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setName("");
    setRole("");
    setText("");
    setRating(5);
    toast("Thank you! Your gourmet review has been submitted successfully.", "success");
  };

  // Score breakdown math
  const totalReviewsCount = reviewsList.length;
  const avgRating = (
    reviewsList.reduce((sum, item) => sum + item.rating, 0) / totalReviewsCount
  ).toFixed(1);

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Award size={12} className="text-brand-yellow" />
            Guestbook
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            Customer Testimonials
          </h1>
          <p className="text-sm text-brand-cream/60 max-w-xl mx-auto leading-relaxed">
            Don&apos;t just take our word for it. Read honest reviews from our Navsari foodies, bloggers, and chefs, or write one yourself!
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Zomato/Google Ratings Summary & submission form */}
        <div className="lg:col-span-1 space-y-8">
          {/* Summary Panel */}
          <div className="bg-brand-navy-light border border-brand-cream/10 p-6 rounded-3xl space-y-6 shadow-xl">
            <h3 className="font-serif font-bold text-lg tracking-wide border-b border-brand-cream/5 pb-3">
              Ratings Summary
            </h3>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <span className="block text-4xl font-black text-brand-yellow">{avgRating}</span>
                <span className="text-[10px] text-brand-cream/50 uppercase tracking-widest mt-1 block">
                  Out of 5.0
                </span>
              </div>
              <div className="flex-1 space-y-1 bg-brand-navy/60 p-3.5 rounded-2xl border border-brand-cream/5">
                <div className="flex gap-1 text-brand-yellow justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-yellow" />
                  ))}
                </div>
                <p className="text-[10px] font-bold text-center mt-1 text-brand-cream/70 uppercase tracking-wider">
                  Based on {totalReviewsCount} Local Reviews
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-brand-cream/60 pt-2">
              <div className="flex items-center justify-between">
                <span>5 Stars</span>
                <div className="flex-1 mx-3 h-1.5 bg-brand-navy rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-yellow rounded-full"
                    style={{
                      width: `${(reviewsList.filter((r) => r.rating === 5).length / totalReviewsCount) * 100}%`,
                    }}
                  />
                </div>
                <span>{reviewsList.filter((r) => r.rating === 5).length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>4 Stars</span>
                <div className="flex-1 mx-3 h-1.5 bg-brand-navy rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-yellow rounded-full"
                    style={{
                      width: `${(reviewsList.filter((r) => r.rating === 4).length / totalReviewsCount) * 100}%`,
                    }}
                  />
                </div>
                <span>{reviewsList.filter((r) => r.rating === 4).length}</span>
              </div>
              <div className="flex items-center justify-between opacity-50">
                <span>3 Stars & Below</span>
                <div className="flex-1 mx-3 h-1.5 bg-brand-navy rounded-full overflow-hidden">
                  <div className="h-full bg-brand-yellow rounded-full w-0" />
                </div>
                <span>0</span>
              </div>
            </div>
          </div>

          {/* Submission Form */}
          <form
            onSubmit={handleSubmitReview}
            className="bg-brand-navy-light border border-brand-cream/10 p-6 rounded-3xl space-y-5 shadow-xl"
          >
            <h3 className="font-serif font-bold text-lg tracking-wide border-b border-brand-cream/5 pb-3">
              Write a Review
            </h3>

            {/* Stars Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">
                Overall Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star
                      size={24}
                      className={
                        star <= rating
                          ? "text-brand-yellow fill-brand-yellow"
                          : "text-brand-cream/20"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Anurag Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream placeholder:text-brand-cream/30 shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">
                Occupation / Role (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Local Foodie"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream placeholder:text-brand-cream/30 shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">
                Gourmet Review
              </label>
              <textarea
                placeholder="Describe your pizza dough, cheese pull, toppings, or delivery experience..."
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream placeholder:text-brand-cream/30 shadow-inner resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-brand-red hover:bg-brand-red/90 text-brand-cream font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              Submit Review
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Right Column: Active Feed of Reviews */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3 border-b border-brand-cream/10 pb-4">
            <MessageSquare className="text-brand-red" size={20} />
            <h3 className="font-serif font-bold text-lg tracking-wide">
              Live Feed ({reviewsList.length})
            </h3>
          </div>

          <div className="space-y-6 max-h-[1100px] overflow-y-auto pr-2 scrollbar-thin">
            {reviewsList.map((review) => {
              const activeLikes = review.likes + (likesState[review.id] || 0);
              const isLiked = likedReviews.includes(review.id);

              return (
                <div
                  key={review.id}
                  className="bg-brand-navy-light border border-brand-cream/10 p-6 rounded-3xl shadow-md space-y-4 group transition-all hover:border-brand-cream/15 relative overflow-hidden animate-scale-up"
                >
                  {/* Decorative background quote mark */}
                  <div className="absolute top-4 right-4 text-brand-cream/5 pointer-events-none">
                    <Quote size={56} />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-serif font-bold text-base leading-tight group-hover:text-brand-yellow transition-colors">
                        {review.name}
                      </h4>
                      <p className="text-[9px] text-brand-cream/50 uppercase tracking-widest font-bold mt-1">
                        {review.role}
                      </p>
                    </div>
                    <span className="text-[10px] text-brand-cream/40 font-medium">
                      {review.date}
                    </span>
                  </div>

                  {/* Stars display */}
                  <div className="flex gap-1 text-brand-yellow">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-brand-yellow" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-brand-cream/75 leading-relaxed font-medium">
                    {review.text}
                  </p>

                  <div className="flex items-center justify-between border-t border-brand-cream/5 pt-4 mt-3">
                    <button
                      onClick={() => handleLike(review.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        isLiked
                          ? "bg-brand-red/10 border-brand-red/20 text-brand-red"
                          : "bg-brand-navy/60 border-brand-cream/5 text-brand-cream/60 hover:text-brand-cream hover:border-brand-cream/10"
                      }`}
                    >
                      <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
                      <span>Helpful ({activeLikes})</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
