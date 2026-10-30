import { SAMPLE_BOOKS } from "../data/books";
import { isSupabaseConfigured, supabase } from "./supabase";

const LOCAL_BOOKS_KEY = "bookworms-lib.books";

function getLocalBooks() {
  const savedBooks = localStorage.getItem(LOCAL_BOOKS_KEY);
  if (savedBooks === null) return SAMPLE_BOOKS;

  const books = JSON.parse(savedBooks);
  if (!Array.isArray(books)) {
    throw new Error(
      "Saved local book data is invalid. Clear this site's browser storage to reset it."
    );
  }
  return books;
}

function saveLocalBooks(books) {
  localStorage.setItem(LOCAL_BOOKS_KEY, JSON.stringify(books));
}

function fromRow(row) {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    genre: row.genre ?? "General",
    year: row.year ?? null,
    cover: row.cover ?? null,
    description: row.description ?? "",
    status: row.status ?? "want-to-read",
    rating: row.rating ?? null,
    pages: row.pages ?? null,
    pdf_url: row.pdf_url ?? null,
  };
}

function toRow(book) {
  return {
    title: book.title,
    author: book.author,
    genre: book.genre || "General",
    year: book.year ?? null,
    cover: book.cover ?? null,
    description: book.description || "",
    status: book.status || "want-to-read",
    rating: book.rating ?? null,
    pages: book.pages ?? null,
    pdf_url: book.pdf_url || null,
  };
}

export async function getDatabaseBooks(query = "") {
  const searchTerm = query.trim().toLowerCase();
  if (!isSupabaseConfigured) {
    const books = getLocalBooks();
    if (!searchTerm) return books;
    return books.filter((book) =>
      [book.title, book.author, book.genre].some((value) =>
        value?.toLowerCase().includes(searchTerm)
      )
    );
  }

  const { data, error } = await supabase
    .from("books")
    .select("id,title,author,genre,year,cover,description,status,rating,pages,pdf_url")
    .order("created_at", { ascending: false });

  if (error) throw error;
  const books = (data || []).map(fromRow);
  if (!searchTerm) return books;

  return books.filter((book) =>
    [book.title, book.author, book.genre].some((value) => value?.toLowerCase().includes(searchTerm))
  );
}

export async function getDatabaseBook(id) {
  if (!isSupabaseConfigured) {
    const localBook = getLocalBooks().find((book) => String(book.id) === String(id));
    if (localBook) return localBook;
  }

  if (/^\d+$/.test(String(id))) {
    if (!isSupabaseConfigured) return null;

    const { data, error } = await supabase
      .from("books")
      .select("id,title,author,genre,year,cover,description,status,rating,pages,pdf_url")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    return data ? fromRow(data) : null;
  }

  const workId = String(id).match(/^openlibrary-(OL\d+W)$/)?.[1];
  if (!workId) return null;

  const response = await fetch(`https://openlibrary.org/works/${workId}.json`);
  if (!response.ok) throw new Error("Could not load this Open Library book.");

  const work = await response.json();
  const authorKey = work.authors?.[0]?.author?.key;
  let author = "Unknown Author";
  if (authorKey) {
    const authorResponse = await fetch(`https://openlibrary.org${authorKey}.json`);
    if (!authorResponse.ok) throw new Error("Could not load the book's author.");
    const authorData = await authorResponse.json();
    author = authorData.name || author;
  }

  return {
    id: `/works/${workId}`,
    title: work.title || "Untitled",
    author,
    genre: work.subjects?.[0] || "General",
    year: Number.parseInt(work.first_publish_date, 10) || null,
    cover: work.covers?.[0] ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg` : null,
    description:
      typeof work.description === "string" ? work.description : (work.description?.value ?? ""),
    status: "want-to-read",
    rating: null,
    pages: null,
    pdf_url: null,
  };
}

export async function addDatabaseBook(book) {
  if (!isSupabaseConfigured) {
    const newBook = {
      ...book,
      id: `local-${globalThis.crypto.randomUUID()}`,
    };
    saveLocalBooks([...getLocalBooks(), newBook]);
    return newBook;
  }

  const { data, error } = await supabase
    .from("books")
    .insert(toRow(book))
    .select("id,title,author,genre,year,cover,description,status,rating,pages,pdf_url")
    .single();

  if (error) throw error;
  return fromRow(data);
}

export async function deleteDatabaseBook(id) {
  if (!isSupabaseConfigured) {
    saveLocalBooks(getLocalBooks().filter((book) => String(book.id) !== String(id)));
    return;
  }

  const { error } = await supabase.from("books").delete().eq("id", id);
  if (error) throw error;
}

export async function seedDatabaseBooks() {
  if (!isSupabaseConfigured) {
    const books = getLocalBooks();
    const existingKeys = new Set(books.map((book) => `${book.title}|${book.author}`.toLowerCase()));
    const newBooks = SAMPLE_BOOKS.filter(
      (book) => !existingKeys.has(`${book.title}|${book.author}`.toLowerCase())
    );
    if (newBooks.length) saveLocalBooks([...books, ...newBooks]);
    return;
  }

  const { data: existingBooks, error: readError } = await supabase
    .from("books")
    .select("title,author");
  if (readError) throw readError;

  const existingKeys = new Set(
    (existingBooks || []).map((book) => `${book.title}|${book.author}`.toLowerCase())
  );
  const newBooks = SAMPLE_BOOKS.filter(
    (book) => !existingKeys.has(`${book.title}|${book.author}`.toLowerCase())
  ).map(toRow);

  if (!newBooks.length) return;

  const { error } = await supabase.from("books").insert(newBooks);
  if (error) throw error;
}
