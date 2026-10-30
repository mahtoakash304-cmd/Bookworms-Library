import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, BookOpen } from "lucide-react";
import { STATUS_LABELS } from "../data/books";
import { addDatabaseBook, deleteDatabaseBook, getDatabaseBooks } from "../lib/booksDb";
import { isSupabaseConfigured } from "../lib/supabase";

const EMPTY_FORM = {
  title: "",
  author: "",
  genre: "",
  year: "",
  pages: "",
  rating: "",
  cover: "",
  pdf_url: "",
  status: "want-to-read",
  description: "",
};

export default function Admin() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [dbError, setDbError] = useState("");

  const {
    data: books = [],
    isLoading,
    isError,
    error: listError,
  } = useQuery({
    queryKey: ["books", "admin"],
    queryFn: () => getDatabaseBooks(),
  });

  const displayBooks = books;
  /* ── Validation ─────────────────────────────────────────── */
  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.author.trim()) e.author = "Author is required.";
    if (form.year && (isNaN(form.year) || form.year < 1000 || form.year > 2100))
      e.year = "Enter a valid year.";
    if (form.pages && (isNaN(form.pages) || form.pages < 1)) e.pages = "Enter a valid page count.";
    if (
      form.rating &&
      (isNaN(form.rating) ||
        form.rating < 0.5 ||
        form.rating > 5 ||
        Number(form.rating) * 2 !== Math.round(Number(form.rating) * 2))
    )
      e.rating = "Enter a rating from 0.5 to 5 in 0.5 increments.";
    for (const field of ["cover", "pdf_url"]) {
      if (!form[field].trim()) continue;
      try {
        const url = new URL(form[field]);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          e[field] = "Enter a valid HTTP or HTTPS URL.";
        }
      } catch {
        e[field] = "Enter a valid HTTP or HTTPS URL.";
      }
    }
    return e;
  }

  /* ── Handlers ───────────────────────────────────────────── */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleAdd(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    const newBook = {
      ...form,
      year: form.year ? parseInt(form.year) : null,
      pages: form.pages ? parseInt(form.pages) : null,
      rating: form.rating ? Number(form.rating) : null,
      cover: form.cover.trim() || null,
      pdf_url: form.pdf_url.trim() || null,
    };

    try {
      setDbError("");
      const savedBook = await addDatabaseBook(newBook);
      await queryClient.invalidateQueries({ queryKey: ["books"] });
      setForm(EMPTY_FORM);
      setErrors({});
      setSuccess(
        isSupabaseConfigured
          ? `"${savedBook.title}" saved to the database.`
          : `"${savedBook.title}" saved in this browser.`
      );
      setTimeout(() => setSuccess(""), 3500);
    } catch (error) {
      setDbError(error.message || "Could not save the book.");
    }
  }

  async function handleDelete(id) {
    try {
      setDbError("");
      await deleteDatabaseBook(id);
      await queryClient.invalidateQueries({ queryKey: ["books"] });
      setSuccess(
        isSupabaseConfigured ? "Book removed from the database." : "Book removed from this browser."
      );
      setTimeout(() => setSuccess(""), 2500);
    } catch (error) {
      setDbError(error.message || "Could not delete the book.");
    }
  }

  /* ── Render ─────────────────────────────────────────────── */
  return (
    <main className="pt-24 px-6 max-w-7xl mx-auto pb-24">
      {/* ── Header ──────────────────────────────────────────── */}
      <section className="section-divider">
        <p className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-4">
          Curation Studio
        </p>
        <h1 className="editorial-heading text-6xl md:text-7xl font-light italic mb-4">
          Curate the <span className="text-white not-italic">Collection</span>
        </h1>
        <p className="font-serif text-gold/60 text-lg max-w-xl">
          Add, review, and remove volumes from the sanctuary&apos;s archives.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* ── Add Book Form ────────────────────────────────── */}
        <section>
          <h2 className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
            Add a Volume
          </h2>

          {!isSupabaseConfigured && (
            <div className="border border-gold/20 bg-gold/5 text-gold/60 font-sans text-xs px-4 py-3 mb-6 leading-relaxed">
              Local mode: changes are saved in this browser only. Connect Supabase to share this
              collection across devices.
            </div>
          )}

          {success && (
            <div className="border border-emerald-400/30 bg-emerald-400/5 text-emerald-400 font-sans text-xs px-4 py-3 mb-6 uppercase tracking-widest animate-fade-in">
              {success}
            </div>
          )}

          {dbError && (
            <div className="border border-red-500/30 bg-red-500/5 text-red-400 font-sans text-xs px-4 py-3 mb-6 leading-relaxed">
              {dbError}
            </div>
          )}

          <form onSubmit={handleAdd} className="flex flex-col gap-4" noValidate>
            <Field
              label="Title *"
              name="title"
              value={form.title}
              onChange={handleChange}
              error={errors.title}
              placeholder="e.g. The Name of the Rose"
            />
            <Field
              label="Author *"
              name="author"
              value={form.author}
              onChange={handleChange}
              error={errors.author}
              placeholder="e.g. Umberto Eco"
            />
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Genre"
                name="genre"
                value={form.genre}
                onChange={handleChange}
                placeholder="e.g. Literary Fiction"
              />
              <Field
                label="Year"
                name="year"
                type="number"
                value={form.year}
                onChange={handleChange}
                error={errors.year}
                placeholder="e.g. 1980"
              />
            </div>
            <Field
              label="Pages"
              name="pages"
              type="number"
              value={form.pages}
              onChange={handleChange}
              error={errors.pages}
              placeholder="e.g. 502"
            />
            <Field
              label="Rating (optional)"
              name="rating"
              type="number"
              min="0.5"
              max="5"
              step="0.5"
              value={form.rating}
              onChange={handleChange}
              error={errors.rating}
              placeholder="e.g. 4.5"
            />
            <Field
              label="Cover image URL"
              name="cover"
              type="url"
              value={form.cover}
              onChange={handleChange}
              error={errors.cover}
              placeholder="https://…"
            />
            <Field
              label="PDF URL (optional)"
              name="pdf_url"
              type="url"
              value={form.pdf_url}
              onChange={handleChange}
              error={errors.pdf_url}
              placeholder="Paste the public Supabase Storage URL"
            />

            {/* Status select */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs uppercase tracking-widest text-gold/40">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="input-dark appearance-none"
              >
                {Object.entries(STATUS_LABELS).map(([val, label]) => (
                  <option key={val} value={val} className="bg-dark-surface">
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description textarea */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs uppercase tracking-widest text-gold/40">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="A brief synopsis…"
                rows={3}
                className="input-dark resize-none"
              />
            </div>

            <button type="submit" className="btn-gold mt-2 flex items-center gap-2 self-start">
              <Plus size={14} />
              {isSupabaseConfigured ? "Save to Database" : "Save Book"}
            </button>
          </form>
        </section>

        {/* ── Current Collection List ──────────────────────── */}
        <section>
          <h2 className="font-sans text-xs uppercase tracking-widest text-gold/40 mb-6">
            Current Collection — {isLoading ? "…" : displayBooks.length} volumes
          </h2>

          {isError && (
            <div
              role="alert"
              className="mb-6 border border-red-500/30 bg-red-500/5 px-4 py-3 font-sans text-xs leading-relaxed text-red-400"
            >
              Could not load the collection: {listError?.message || "Please try again."}
            </div>
          )}

          {!isLoading && displayBooks.length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-3 text-center">
              <BookOpen size={28} className="text-gold/20" />
              <p className="font-serif italic text-gold/30">The collection is empty.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2 max-h-[680px] overflow-y-auto pr-1">
              {displayBooks.map((book) => (
                <AdminBookRow key={book.id} book={book} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

/* ── Sub-components ───────────────────────────────────────────── */

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  min,
  max,
  step,
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="font-sans text-xs uppercase tracking-widest text-gold/40">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={["input-dark", error ? "border-red-500/60" : ""].join(" ")}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="font-sans text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function AdminBookRow({ book, onDelete }) {
  const statusLabel = STATUS_LABELS[book.status] ?? book.status;

  return (
    <div className="card-dark flex items-center gap-3 p-3 group">
      <div className="w-8 h-11 flex-shrink-0 bg-dark overflow-hidden">
        {book.cover ? (
          <img src={book.cover} alt="" className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen size={12} className="text-gold/20" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-serif text-sm text-gold leading-snug truncate">{book.title}</p>
        <p className="font-sans text-[11px] text-gold/40 truncate">{book.author}</p>
        <p className="font-sans text-[10px] text-gold/25 uppercase tracking-wider">{statusLabel}</p>
      </div>

      <button
        onClick={() => onDelete(book.id)}
        className="p-1 text-gold/60 transition-colors hover:text-red-400 md:opacity-0 md:group-hover:opacity-100"
        aria-label={`Remove ${book.title}`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
