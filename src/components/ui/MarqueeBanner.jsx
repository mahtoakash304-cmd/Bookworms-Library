const DEFAULT_ITEMS = [
  "New Arrivals",
  "Limited Editions",
  "Rare Finds",
  "Curated Selections",
  "First Editions",
];

export default function MarqueeBanner({ items = DEFAULT_ITEMS, rotate = true }) {
  // Duplicate items so the scroll loops seamlessly
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={[
        "relative overflow-hidden bg-gold py-3 -mx-6 mb-12",
        rotate ? "rotate-1" : "",
      ].join(" ")}
      aria-hidden="true"
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="text-dark font-sans font-bold uppercase tracking-widest text-xs px-8"
          >
            {item} &bull;
          </span>
        ))}
      </div>
    </div>
  );
}
