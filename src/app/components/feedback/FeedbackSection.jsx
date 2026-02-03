import { useState } from "react";
import { FeedbackForm } from "./FeedbackForm";
import { ReviewCard } from "./ReviewCard";

export function FeedbackSection() {
  const [reviews, setReviews] = useState([
    {
      name: "Rahul P.",
      branch: "Hadapsar",
      rating: 5,
      comment: "Back pain reduced within 3 sessions. Excellent care.",
      verified: true,
    },
  ]);

  const addReview = (review) => {
    setReviews([review, ...reviews]);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
      <FeedbackForm onSubmit={addReview} />

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Patient Reviews</h3>

        {reviews.map((review, index) => (
          <ReviewCard key={index} review={review} />
        ))}
      </div>
    </section>
  );
}
