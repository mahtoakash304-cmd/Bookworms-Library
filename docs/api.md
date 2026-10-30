# 📡 API Reference — BookWorms Lib

BookWorms Lib is a React frontend that can store its curated collection in
browser local storage or Supabase, and uses the public Open Library API for
additional search results.

---

## Open Library API (Primary)

Base URL: `https://openlibrary.org`

### Search Books

**Endpoint:** `GET /search.json`

Used in: `src/hooks/useBooks.js → searchBooks()`

```
GET https://openlibrary.org/search.json?q={query}&limit=12&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median
```

**Query Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `q` | string | Search query (title, author, ISBN) |
| `limit` | number | Max results to return (default: 10) |
| `fields` | string | Comma-separated fields to return |

**Example Response:**

```json
{
  "numFound": 234,
  "start": 0,
  "docs": [
    {
      "key": "/works/OL45804W",
      "title": "The Name of the Rose",
      "author_name": ["Umberto Eco"],
      "first_publish_year": 1980,
      "cover_i": 8739161,
      "number_of_pages_median": 502
    }
  ]
}
```

**How we map it to our `Book` shape:**

```js
{
  id: book.key,                          // "/works/OL45804W"
  title: book.title,
  author: book.author_name?.[0],
  year: book.first_publish_year,
  cover: `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`,
  pages: book.number_of_pages_median,
  status: "want-to-read",
  rating: null,
}
```

---

### Cover Images

**Endpoint:** `GET https://covers.openlibrary.org/b/id/{cover_id}-{size}.jpg`

| Size Suffix | Dimensions |
|---|---|
| `-S` | Small (~42px) |
| `-M` | Medium (~180px) |
| `-L` | Large (~500px) |

Example:
```
https://covers.openlibrary.org/b/id/8739161-L.jpg
```

---

## Data Shapes

### `Book` object

```ts
{
  id: string;           // Unique ID (Open Library key or UUID for custom books)
  title: string;
  author: string;
  genre?: string;
  year?: number | null;
  cover?: string | null; // Full image URL
  description?: string;
  status: "read" | "reading" | "want-to-read";
  rating?: number | null; // values from 0.5 to 5 are supported
  pages?: number | null;
  pdf_url?: string | null;
}
```

Supabase assigns numeric IDs to stored books. Open Library search results use
their Open Library work key and are not automatically inserted into Supabase.
`pdf_url` is an optional public URL for a PDF stored in Supabase Storage.

---

## React Query Keys

| Key | Description |
|---|---|
| `["books", query]` | Search results for a given query string |
| `["sample-books"]` | Local seed data (never re-fetches) |

---

## Google Books API (Optional)

If you set `VITE_GOOGLE_BOOKS_API_KEY` in your `.env`, you can extend `useBooks.js` to use the Google Books API for richer metadata (publisher, ISBN, descriptions).

**Base URL:** `https://www.googleapis.com/books/v1`

**Search Endpoint:**
```
GET /volumes?q={query}&maxResults=12&key={VITE_GOOGLE_BOOKS_API_KEY}
```

Get your key at: https://console.cloud.google.com/apis/library/books.googleapis.com

---

## Future API Considerations

If you add a backend in the future, here are suggested REST endpoints:

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/books` | List all books in user's library |
| `POST` | `/api/books` | Add a book |
| `PATCH` | `/api/books/:id` | Update status or rating |
| `DELETE` | `/api/books/:id` | Remove a book |
| `GET` | `/api/profile/stats` | Aggregated reading statistics |
