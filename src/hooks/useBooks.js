import { useQuery } from "@tanstack/react-query";
import { SAMPLE_BOOKS } from "../data/books";
import { getDatabaseBooks } from "../lib/booksDb";

const OPEN_LIBRARY_BASE = import.meta.env.VITE_OPEN_LIBRARY_BASE_URL || "https://openlibrary.org";

async function searchOpenLibrary(query) {
  const res = await fetch(
    `${OPEN_LIBRARY_BASE}/search.json?q=${encodeURIComponent(query)}&limit=12&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median`
  );

  if (!res.ok) throw new Error("Failed to fetch from Open Library");

  const data = await res.json();

  return data.docs.map((book) => ({
    id: book.key,
    title: book.title,
    author: book.author_name?.[0] ?? "Unknown Author",
    year: book.first_publish_year ?? null,
    cover: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` : null,
    pages: book.number_of_pages_median ?? null,
    status: "want-to-read",
    rating: null,
    description: "",
    genre: "General",
  }));
}

async function searchBooks(query) {
  if (!query.trim()) return getDatabaseBooks();

  // Search our own collection first. If Open Library is unavailable,
  // the database results still remain usable.
  const [databaseResult, openLibraryResult] = await Promise.allSettled([
    getDatabaseBooks(query),
    searchOpenLibrary(query),
  ]);

  const databaseBooks = databaseResult.status === "fulfilled" ? databaseResult.value : [];
  const externalBooks = openLibraryResult.status === "fulfilled" ? openLibraryResult.value : [];

  if (databaseResult.status === "rejected") throw databaseResult.reason;

  const seen = new Set(databaseBooks.map((book) => `${book.title}|${book.author}`.toLowerCase()));
  const merged = [...databaseBooks];

  for (const book of externalBooks) {
    const key = `${book.title}|${book.author}`.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(book);
    }
  }

  return merged;
}

export function useBooks(query = "") {
  return useQuery({
    queryKey: ["books", query],
    queryFn: () => searchBooks(query),
    placeholderData: SAMPLE_BOOKS,
  });
}

export function useSampleBooks() {
  return useQuery({
    queryKey: ["sample-books"],
    queryFn: () => Promise.resolve(SAMPLE_BOOKS),
    staleTime: Infinity,
  });
}
