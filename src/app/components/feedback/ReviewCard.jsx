import { Star } from "lucide-react";

export function ReviewCard({ review }) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
      {/* Star Rating */}
      <div className="flex items-center gap-1 mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={
              star <= review.rating
                ? "fill-secondary text-secondary"
                : "text-muted-foreground"
            }
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-sm text-foreground mb-3">“{review.comment}”</p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{review.name} • {review.branch}</span>
        {review.verified && (
          <span className="text-secondary font-medium">✔ Verified Patient</span>
        )}
      </div>
    </div>
  );
}
