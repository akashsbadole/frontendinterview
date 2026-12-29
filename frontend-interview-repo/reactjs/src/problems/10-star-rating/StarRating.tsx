import { KeyboardEvent, useState } from "react";

export function StarRating() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const shownRating = hoveredRating || rating;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, star: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextRating = Math.min(star + 1, 5);
      setRating(nextRating);
      document.getElementById(`star-${nextRating}`)?.focus();
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextRating = Math.max(star - 1, 1);
      setRating(nextRating);
      document.getElementById(`star-${nextRating}`)?.focus();
    }
  }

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
            id={`star-${star}`}
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star} star${star === 1 ? "" : "s"}`}
            tabIndex={rating === star || (rating === 0 && star === 1) ? 0 : -1}
            style={{ border: 0, fontSize: "28px", color: star <= shownRating ? "#e8a10c" : "#adb6c4" }}
            onMouseEnter={() => setHoveredRating(star)}
            onClick={() => setRating(star)}
            onKeyDown={(event) => handleKeyDown(event, star)}
          >
            ★
          </button>
        ))}
      </div>
      <p aria-live="polite">Selected rating: {rating || "none"}</p>
    </section>
  );
}
