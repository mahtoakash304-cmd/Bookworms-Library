import { useState } from "react";
import { useBooks } from "../hooks/useBooks";
import BookCard from "../components/ui/BookCard";
import MarqueeBanner from "../components/ui/MarqueeBanner";
import SearchBar from "../components/ui/SearchBar";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";

export default function Home() {
  const [query, setQuery] = useState("");
  const { data: books, isLoading, isError, error, refetch } = useBooks(query);

  return (
    <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
      {/* ── Editorial Header ───────────────────────────────────── */}
      <section className="section-divider">
        <p className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
          Est. MMXXIV — The Bibliophile&apos;s Sanctuary
        </p>
        <h1 className="font-serif text-7xl md:text-8xl font-light tracking-tighter leading-none italic mb-6 text-gold">
          The Bibliophile&apos;s <span className="text-white not-italic">Sanctuary</span>
        </h1>
        <p className="text-xl max-w-2xl text-gold/70 leading-relaxed font-serif">
          Curating silence and story in a digital age. Welcome to the refined collection of
          Bookworms Lib.
        </p>
      </section>

      {/* ── Gold Marquee ──────────────────────────────────────── */}
      <MarqueeBanner />

      {/* ── Search + Filter bar ───────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <SearchBar onSearch={setQuery} placeholder="Search by title, author…" />
        {query && (
          <p className="font-sans text-xs text-gold/30 uppercase tracking-widest">
            Results for &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {/* ── Book Grid ─────────────────────────────────────────── */}
      {isLoading && <LoadingSpinner />}

      {isError && (
        <ErrorMessage
          message={`Could not load the collection. ${error?.message || "Please try again."}`}
          onRetry={refetch}
        />
      )}

      {!isLoading && !isError && books?.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-serif italic text-gold/40 text-lg">
            No volumes found for &ldquo;{query}&rdquo;
          </p>
        </div>
      )}

      {!isLoading && !isError && books?.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {/* ── Footer editorial line ─────────────────────────────── */}
      <div className="mt-24 pt-8 border-t border-gold/10 flex justify-between items-center">
        <p className="font-serif italic text-gold/20 text-sm">
          &ldquo;A room without books is like a body without a soul.&rdquo;
        </p>
        <p className="font-sans text-xs text-gold/20 uppercase tracking-widest hidden md:block">
          — Cicero
        </p>
      </div>
    </main>
  );
}
