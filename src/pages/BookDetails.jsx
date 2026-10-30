import { ArrowLeft, BookOpen, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getDatabaseBook } from "../lib/booksDb";
import { STATUS_COLORS, STATUS_LABELS } from "../data/books";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const routeBook = location.state?.book;
  const hasRouteBook = routeBook && String(routeBook.id) === id;
  const {
    data: book,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["book", id],
    queryFn: () => (hasRouteBook ? routeBook : getDatabaseBook(id)),
    initialData: hasRouteBook ? routeBook : undefined,
  });

  if (isLoading) return <LoadingSpinner />;

  if (isError) {
    return (
      <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
        <ErrorMessage
          message={`Could not load this book. ${error?.message || "Please try again."}`}
          onRetry={refetch}
        />
      </main>
    );
  }

  if (!book) {
    return (
      <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-outline inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to Collection
        </button>
        <p className="mt-10 font-serif italic text-gold/50">Book not found.</p>
      </main>
    );
  }

  const statusColor = STATUS_COLORS[book.status] ?? "text-gold/40";
  const statusLabel = STATUS_LABELS[book.status] ?? book.status;

  return (
    <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-10 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-gold/60 transition-colors hover:text-gold"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <section className="grid gap-10 md:grid-cols-[minmax(220px,320px)_1fr]">
        <div className="aspect-[3/4] overflow-hidden bg-dark-surface border border-dark-border">
          {book.cover ? (
            <img
              src={book.cover}
              alt={`Cover of ${book.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BookOpen size={64} className="text-gold/20" />
            </div>
          )}
        </div>

        <div>
          <p className="mb-4 font-sans text-xs uppercase tracking-widest text-gold/40">
            {book.genre || "General"}
          </p>
          <h1 className="font-serif text-5xl font-light leading-tight text-gold md:text-6xl">
            {book.title}
          </h1>
          <p className="mt-4 font-sans text-sm uppercase tracking-wider text-gold/50">
            {book.author}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-sm text-gold/50">
            {book.year && <span>{book.year}</span>}
            {book.pages && <span>{book.pages.toLocaleString()} pages</span>}
            <span className={statusColor}>{statusLabel}</span>
          </div>

          {book.rating != null && (
            <div
              className="mt-6 flex items-center gap-2"
              aria-label={`Rating: ${book.rating} out of 5`}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={14}
                    className={
                      index < Math.round(book.rating) ? "fill-gold text-gold" : "text-gold/20"
                    }
                  />
                ))}
              </div>
              <span className="font-sans text-xs text-gold/50">{book.rating} / 5</span>
            </div>
          )}

          {book.description && (
            <p className="mt-8 max-w-2xl font-serif text-lg leading-relaxed text-gold/60">
              {book.description}
            </p>
          )}

          {book.pdf_url && (
            <a
              href={book.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 inline-flex items-center gap-2 no-underline"
            >
              <BookOpen size={16} />
              Read Book
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
