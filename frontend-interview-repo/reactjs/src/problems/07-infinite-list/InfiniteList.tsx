import { useEffect, useRef, useState } from "react";

export function InfiniteList() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<number[]>(() => Array.from({ length: 20 }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const element = loaderRef.current;
    if (!element || !hasMore) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || loading) return;

      setLoading(true);
      window.setTimeout(() => {
        setItems((current) => {
          const start = current.length + 1;
          const next = Array.from({ length: 20 }, (_, i) => start + i);
          if (current.length >= 80) setHasMore(false);
          return [...current, ...next];
        });
        setLoading(false);
      }, 300);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  return (
    <section className="panel">
      <ul>
        {items.map((item) => <li key={item}>Item {item}</li>)}
      </ul>
      {loading && <p role="status">Loading more...</p>}
      {hasMore ? <div ref={loaderRef} aria-hidden="true" /> : <p>End of list</p>}
    </section>
  );
}
