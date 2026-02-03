import { useState } from "react";
import { Star } from "lucide-react";

export function FeedbackForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [form, setForm] = useState({
    name: "",
    branch: "",
    treatment: "",
    comment: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return alert("Please select rating");

    onSubmit({ ...form, rating, verified: true });

    setForm({ name: "", branch: "", treatment: "", comment: "" });
    setRating(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg p-6 space-y-4"
    >
      <h3 className="text-lg font-medium">Share Your Experience</h3>

      {/* Rating */}
      <div>
        <label className="block mb-1">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={22}
              onClick={() => setRating(star)}
              className={`cursor-pointer ${
                star <= rating ? "fill-secondary text-secondary" : "text-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Name */}
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Patient Name"
        className="w-full rounded-md bg-input-background px-3 py-2 outline-none"
        required
      />

      {/* Branch */}
      <select
        name="branch"
        value={form.branch}
        onChange={handleChange}
        className="w-full rounded-md bg-input-background px-3 py-2 outline-none"
        required
      >
        <option value="">Select Branch</option>
        <option>Hadapsar</option>
        <option>Bhekrai Nagar</option>
        <option>Shewalewadi</option>
      </select>

      {/* Treatment */}
      <input
        name="treatment"
        value={form.treatment}
        onChange={handleChange}
        placeholder="Treatment (Back Pain, Neck Pain...)"
        className="w-full rounded-md bg-input-background px-3 py-2 outline-none"
      />

      {/* Comment */}
      <textarea
        name="comment"
        value={form.comment}
        onChange={handleChange}
        placeholder="Your feedback"
        rows={4}
        className="w-full rounded-md bg-input-background px-3 py-2 outline-none"
        required
      />

      {/* Submit */}
      <button
        type="submit"
        className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition"
      >
        Submit Feedback
      </button>
    </form>
  );
}
