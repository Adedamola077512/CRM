import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// ✅ Define ThemeToggle as its own component
function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  return (
    <div className="flex transition-colors duration-500">
      <button
        onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        className="px-3 py-2 rounded border text-white"
      >
        {theme === "light" ? "🌞" : "🌙"}
      </button>
    </div>
  );
}

// ✅ Topbar component
export default function Topbar({ onToggle }) {
  const loc = useLocation();

  return (
    <header className="bg-white/60 dark:bg-slate-900/60 backdrop-blur sticky top-0 z-10 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onToggle} className="md:hidden px-2 py-1 border rounded">
            ☰
          </button>
          <h2 className="text-lg font-semibold">
            {loc.pathname === "/"
              ? "Dashboard"
              : loc.pathname.replace("/", "").toUpperCase()}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden sm:flex gap-3">
            <Link
              to="/customers"
              className="text-sm border px-4 font-semibold text-[#F9FAFB] bg-[#F97316] hover:bg-[#EA580C] py-2 rounded"
            >
              Customers
            </Link>
            <Link
              to="/settings"
              className="text-sm border px-4 font-semibold text-[#F9FAFB] bg-[#F97316] hover:bg-[#EA580C] py-2 rounded"
            >
              Settings
            </Link>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
