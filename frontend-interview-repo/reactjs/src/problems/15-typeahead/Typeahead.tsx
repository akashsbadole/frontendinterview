import { useEffect, useState } from "react";

const cities = ["Amsterdam", "Berlin", "London", "Mumbai", "New York", "Paris", "Sydney", "Tokyo"];

export function Typeahead() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const suggestions = query
    ? cities.filter((city) => city.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => setActiveIndex(-1), [query]);

  return (
    <section className="panel">
      <label htmlFor="city">City</label>
      <input
        id="city"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={suggestions.length > 0}
        aria-controls="city-options"
        aria-activedescendant={activeIndex >= 0 ? `city-${activeIndex}` : undefined}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") setActiveIndex((index) => Math.min(index + 1, suggestions.length - 1));
          if (event.key === "ArrowUp") setActiveIndex((index) => Math.max(index - 1, 0));
          if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            setQuery(suggestions[activeIndex]);
          }
          if (event.key === "Escape") {
            event.preventDefault();
            setQuery("");
          }
        }}
      />
      {suggestions.length > 0 && (
        <ul id="city-options" role="listbox">
          {suggestions.map((city, index) => (
            <li
              id={`city-${index}`}
              role="option"
              aria-selected={activeIndex === index}
              key={city}
              onMouseDown={(event) => {
                event.preventDefault();
                setQuery(city);
              }}
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
