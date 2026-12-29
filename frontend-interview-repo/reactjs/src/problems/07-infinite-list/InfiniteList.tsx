import { useEffect, useRef, useState } from "react";

export function InfiniteList() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<number[]>(() => Array.from({ length: 20 }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const element = loaderRef.current;
    if (!element || !hasMore) return;
    let timerId: number | undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || loading) return;

      setLoading(true);
      timerId = window.setTimeout(() => {
        setItems((current) => [
          ...current,
          ...Array.from({ length: 20 }, (_, index) => current.length + index + 1),
        ]);
        setPage((current) => current + 1);
        if (page >= 4) setHasMore(false);
        setLoading(false);
      }, 300);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [hasMore, loading, page]);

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
