import { useState } from "react";

export function StarRating() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const shownRating = hoveredRating || rating;

  return (
    <section className="panel">
      <div
        role="radiogroup"
        aria-label="Rating"
        onMouseLeave={() => setHoveredRating(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star} star${star === 1 ? "" : "s"}`}
            style={{ border: 0, fontSize: "28px", color: star <= shownRating ? "#e8a10c" : "#adb6c4" }}
            onMouseEnter={() => setHoveredRating(star)}
            onClick={() => setRating(star)}
          >
            ★
          </button>
        ))}
      </div>
      <p aria-live="polite">Selected rating: {rating || "none"}</p>
    </section>
  );
}
