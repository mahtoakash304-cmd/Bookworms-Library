/**
 * Sample seed data for BookWorms Lib.
 * Used as fallback when Supabase is not configured.
 * Replace or extend with your own collection.
 */

export const SAMPLE_BOOKS = [
  {
    id: "1",
    title: "The Name of the Rose",
    author: "Umberto Eco",
    genre: "Historical Mystery",
    year: 1980,
    cover: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
    description:
      "A medieval murder mystery set in a northern Italian monastery, weaving semiotics, biblical analysis, and literary theory into a thrilling detective narrative.",
    status: "read",
    rating: 5,
    pages: 502,
  },
  {
    id: "2",
    title: "Middlemarch",
    author: "George Eliot",
    genre: "Literary Fiction",
    year: 1871,
    cover: "https://covers.openlibrary.org/b/id/12820044-L.jpg",
    description:
      "A sweeping story of English provincial life, exploring the lives of several characters in the fictional Midlands town of Middlemarch.",
    status: "reading",
    rating: null,
    pages: 904,
  },
  {
    id: "3",
    title: "Invisible Cities",
    author: "Italo Calvino",
    genre: "Philosophical Fiction",
    year: 1972,
    cover: "https://covers.openlibrary.org/b/id/8226198-L.jpg",
    description:
      "Marco Polo describes 55 fantastical cities to Kublai Khan, each a meditation on memory, desire, and the human condition.",
    status: "want-to-read",
    rating: null,
    pages: 165,
  },
  {
    id: "4",
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    genre: "Satirical Fantasy",
    year: 1967,
    cover: "https://covers.openlibrary.org/b/id/10527200-L.jpg",
    description:
      "The Devil visits Soviet Moscow with his entourage, wreaking havoc on its literary establishment, while interwoven chapters retell the story of Pontius Pilate.",
    status: "read",
    rating: 5,
    pages: 480,
  },
  {
    id: "5",
    title: "Stoner",
    author: "John Williams",
    genre: "Literary Fiction",
    year: 1965,
    cover: "https://covers.openlibrary.org/b/id/8090816-L.jpg",
    description:
      "The quiet, tragic story of William Stoner, a Missouri farmer's son who becomes a university professor and discovers a love of literature.",
    status: "read",
    rating: 4,
    pages: 278,
  },
  {
    id: "6",
    title: "The Remains of the Day",
    author: "Kazuo Ishiguro",
    genre: "Literary Fiction",
    year: 1989,
    cover: "https://covers.openlibrary.org/b/id/10583843-L.jpg",
    description:
      "A butler reflects on his decades of service and the choices he made, in a meditation on dignity, regret, and the nature of a life well lived.",
    status: "want-to-read",
    rating: null,
    pages: 258,
  },
];

export const STATUS_LABELS = {
  read: "Read",
  reading: "Currently Reading",
  "want-to-read": "Want to Read",
};

export const STATUS_COLORS = {
  read: "text-emerald-400",
  reading: "text-gold",
  "want-to-read": "text-blue-400",
};

export const GENRES = [
  "All",
  "Literary Fiction",
  "Historical Mystery",
  "Philosophical Fiction",
  "Satirical Fantasy",
  "Classic",
];
