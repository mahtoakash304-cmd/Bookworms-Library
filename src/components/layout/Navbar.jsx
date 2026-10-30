import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Collection" },
  { to: "/profile", label: "My Shelf" },
  { to: "/admin", label: "Curate" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20 bg-dark/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group no-underline"
          onClick={() => setIsOpen(false)}
        >
          <BookOpen
            size={20}
            className="text-gold group-hover:scale-110 transition-transform duration-200"
          />
          <span className="font-serif text-xl text-gold tracking-tight italic">
            Bookworms <span className="text-white font-light">Lib</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  "font-sans text-xs uppercase tracking-widest transition-colors duration-200 no-underline",
                  isActive
                    ? "text-gold border-b border-gold pb-0.5"
                    : "text-gold/50 hover:text-gold/80",
                ].join(" ")
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gold p-1"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <nav className="md:hidden border-t border-gold/20 bg-dark" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                [
                  "block px-6 py-4 font-sans text-xs uppercase tracking-widest border-b border-gold/10 no-underline transition-colors",
                  isActive ? "text-gold bg-gold/5" : "text-gold/50 hover:text-gold",
                ].join(" ")
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
