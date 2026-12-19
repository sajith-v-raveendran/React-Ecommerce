import { useState } from "react";
import type { FormEvent } from "react";
import { Star, Quote } from "lucide-react";

import type { Review } from "../types/Review";
import { reviews as initialReviews } from "../data/reviews";

function Reviews() {
  const [reviews, setReviews] =
    useState<Review[]>(initialReviews);

  const [name, setName] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [rating, setRating] = useState<number>(5);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      return;
    }

    const newReview: Review = {
      id: Date.now(),
      name: name.trim(),
      comment: comment.trim(),
      rating,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews((previous) => [newReview, ...previous]);

    setName("");
    setComment("");
    setRating(5);
  };

  return (
    <section className="reviews-section" id="reviews">

      <div className="reviews-heading">
        <span className="reviews-badge">
          CUSTOMER FEEDBACK
        </span>

        <h2>What Our Customers Say</h2>

        <p>
          Explore our demo reviews or share your feedback.
        </p>
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>

            <Quote className="quote-icon" size={30} />

            <div className="review-stars">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={18}
                  fill={
                    index < review.rating
                      ? "#f59e0b"
                      : "none"
                  }
                  color="#f59e0b"
                />
              ))}
            </div>

            <p className="review-comment">
              "{review.comment}"
            </p>

            <div className="review-author">
              <div className="review-avatar">
                {review.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h4>{review.name}</h4>
                <span>{review.date}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Review Form */}

      <div className="review-form-container">
        <h3>Write a Review</h3>

        <p>We would love to hear your feedback!</p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="review-name">Your Name</label>

            <input
              id="review-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="review-rating">Your Rating</label>

            <select
              id="review-rating"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
              <option value={4}>⭐⭐⭐⭐ Very Good</option>
              <option value={3}>⭐⭐⭐ Good</option>
              <option value={2}>⭐⭐ Fair</option>
              <option value={1}>⭐ Poor</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="review-comment">Your Review</label>

            <textarea
              id="review-comment"
              placeholder="Share your shopping experience..."
              value={comment}
              maxLength={1000}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              required
            />
          </div>

          <button type="submit" className="submit-review-btn">
            Submit Review
          </button>

        </form>
      </div>

    </section>
  );
}

export default Reviews;