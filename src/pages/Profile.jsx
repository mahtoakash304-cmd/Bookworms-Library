import { useMemo } from "react";
import { BookOpen, BookMarked, CheckCheck, Star } from "lucide-react";
import { useBooks } from "../hooks/useBooks";
import { STATUS_LABELS, STATUS_COLORS } from "../data/books";
import StatCard from "../components/ui/StatCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";

export default function Profile() {
  const { data: books, isLoading, isError, error, refetch } = useBooks();

  const stats = useMemo(() => {
    if (!books) return null;
    const read = books.filter((b) => b.status === "read");
    const reading = books.filter((b) => b.status === "reading");
    const wantToRead = books.filter((b) => b.status === "want-to-read");
    const rated = read.filter((b) => b.rating);
    const avgRating = rated.length
      ? (rated.reduce((s, b) => s + b.rating, 0) / rated.length).toFixed(1)
      : "—";
    const totalPages = read.reduce((s, b) => s + (b.pages ?? 0), 0);

    return { read, reading, wantToRead, avgRating, totalPages, total: books.length };
  }, [books]);

  if (isLoading) return <LoadingSpinner />;
  if (isError) {
    return (
      <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
        <ErrorMessage
          message={`Could not load your shelf. ${error?.message || "Please try again."}`}
          onRetry={refetch}
        />
      </main>
    );
  }

  return (
    <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="section-divider">
        <p className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-4">
          My Reading Life
        </p>
        <h1 className="editorial-heading text-6xl md:text-7xl font-light italic mb-4">
          The <span className="text-white not-italic">Shelf</span>
        </h1>
        <p className="font-serif text-gold/60 text-lg max-w-xl">
          A record of pages turned, worlds entered, and hours well spent.
        </p>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <StatCard label="Books Read" value={stats?.read.length ?? 0} icon={CheckCheck} />
        <StatCard label="Reading Now" value={stats?.reading.length ?? 0} icon={BookOpen} />
        <StatCard label="Want to Read" value={stats?.wantToRead.length ?? 0} icon={BookMarked} />
        <StatCard label="Avg Rating" value={stats?.avgRating ?? "—"} icon={Star} />
      </div>

      {/* ── Currently Reading ─────────────────────────────────── */}
      {stats?.reading.length > 0 && (
        <section className="mb-16">
          <h2 className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
            Currently Reading
          </h2>
          <div className="flex flex-col gap-3">
            {stats.reading.map((book) => (
              <ShelfRow key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      {/* ── Read ──────────────────────────────────────────────── */}
      {stats?.read.length > 0 && (
        <section className="mb-16">
          <h2 className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
            Completed — {stats.totalPages.toLocaleString()} pages total
          </h2>
          <div className="flex flex-col gap-3">
            {stats.read.map((book) => (
              <ShelfRow key={book.id} book={book} showRating />
            ))}
          </div>
        </section>
      )}

      {/* ── Want to Read ──────────────────────────────────────── */}
      {stats?.wantToRead.length > 0 && (
        <section>
          <h2 className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
            On the List
          </h2>
          <div className="flex flex-col gap-3">
            {stats.wantToRead.map((book) => (
              <ShelfRow key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

/* ── Shelf row sub-component ──────────────────────────────────── */
function ShelfRow({ book, showRating = false }) {
  const statusColor = STATUS_COLORS[book.status] ?? "text-gold/40";
  const statusLabel = STATUS_LABELS[book.status] ?? book.status;

  return (
    <div className="card-dark flex items-center gap-4 p-4">
      {/* Tiny cover */}
      <div className="w-10 h-14 flex-shrink-0 bg-dark overflow-hidden">
        {book.cover ? (
          <img src={book.cover} alt="" className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen size={14} className="text-gold/20" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-serif text-gold leading-snug truncate">{book.title}</p>
        <p className="font-sans text-xs text-gold/40 uppercase tracking-wider truncate">
          {book.author}
        </p>
      </div>

      {/* Right side */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className={`font-sans text-[10px] uppercase tracking-widest ${statusColor}`}>
          {statusLabel}
        </span>
        {showRating && book.rating && (
          <div className="flex gap-0.5">
            {Array.from({ length: book.rating }).map((_, i) => (
              <Star key={i} size={9} className="text-gold fill-gold" />
            ))}
          </div>
        )}
        {book.pages && (
          <span className="font-sans text-[10px] text-gold/20">
            {book.pages.toLocaleString()} pp
          </span>
        )}
      </div>
    </div>
  );
}
