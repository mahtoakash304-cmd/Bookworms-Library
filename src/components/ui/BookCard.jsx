import { Star, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { STATUS_LABELS, STATUS_COLORS } from "../../data/books";

function StarRating({ rating }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={10} className={i < rating ? "text-gold fill-gold" : "text-gold/20"} />
      ))}
    </div>
  );
}

export default function BookCard({ book }) {
  const statusColor = STATUS_COLORS[book.status] ?? "text-gold/40";
  const statusLabel = STATUS_LABELS[book.status] ?? book.status;
  const routeId = String(book.id).replace(/^\/works\/(OL\d+W)$/, "openlibrary-$1");

  return (
    <Link
      to={`/book/${encodeURIComponent(routeId)}`}
      state={{ book }}
      className="block no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      aria-label={`View details for ${book.title}`}
    >
      <article className="card-dark group flex flex-col animate-slide-up h-full">
        {/* Cover */}
        <div className="aspect-[3/4] overflow-hidden bg-dark relative">
          {book.cover ? (
            <img
              src={book.cover}
              alt={`Cover of ${book.title}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
          ) : null}
          {/* Fallback */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ display: book.cover ? "none" : "flex" }}
          >
            <BookOpen size={32} className="text-gold/20" />
          </div>

          {/* Status pill */}
          <div className="absolute top-3 left-3">
            <span className={`font-sans text-[10px] uppercase tracking-widest ${statusColor}`}>
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col gap-1 flex-1">
          <h3 className="font-serif text-lg leading-tight text-gold line-clamp-2">{book.title}</h3>
          <p className="font-sans text-xs text-gold/50 uppercase tracking-wider">{book.author}</p>

          {(book.year || book.pages) && (
            <p className="font-sans text-xs text-gold/30">
              {book.year && <span>{book.year}</span>}
              {book.year && book.pages && <span> · </span>}
              {book.pages && <span>{book.pages.toLocaleString()} pages</span>}
            </p>
          )}

          <StarRating rating={book.rating} />

          {book.description && (
            <p className="font-sans text-xs text-gold/40 leading-relaxed line-clamp-3 mt-2">
              {book.description}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
