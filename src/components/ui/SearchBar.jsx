import { useState } from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({ onSearch, placeholder = "Search the collection..." }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(value.trim());
  }

  function handleClear() {
    setValue("");
    onSearch("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2" role="search">
      <div className="relative flex-1">
        <Search
          size={14}
          className="pointer-events-none absolute left-4 text-gold/30"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="input-dark pl-10 pr-10"
          aria-label="Search books"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-4 text-gold/30 transition-colors hover:text-gold"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <button type="submit" className="btn-outline flex items-center gap-2 px-4 py-3">
        <Search size={14} aria-hidden="true" />
        <span>Search</span>
      </button>
    </form>
  );
}
