import { useState } from "react";
import {
  Coffee,
  Menu,
  X,
  Search,
  Heart,
  ArrowUpRight,
  Moon,
  Sun,
  LogOut
} from "lucide-react";
import { useAuth } from "../auth/useAuth";

function Navbar({
  favoritesCount = 0,
  darkMode = false,
  onToggleTheme = () => {}
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const { signOut } = useAuth();

  const links = [
    { name: "Home", href: "#home" },
    { name: "Explore Cafés", href: "#explore" },
    { name: "Favorites", href: "#favorites" }
  ];

  const navText = darkMode ? "text-[#e8d9cb]" : "text-[#35251e]";
  const mutedText = darkMode ? "text-[#b9a99b]" : "text-[#81766c]";
  const borderColor = darkMode ? "border-[#46372d]" : "border-[#eee5da]";
  const buttonBorder = darkMode ? "border-[#574435]" : "border-[#e8dfd4]";
  const hoverBg = darkMode ? "hover:bg-[#352a23]" : "hover:bg-[#f2ede6]";
  const softBg = darkMode ? "bg-[#352a23]" : "bg-[#eee5da]";
  const accentText = darkMode ? "text-[#c49a76]" : "text-[#76533d]";
  const navBackground = darkMode
    ? "bg-[#1c1714]/95"
    : "bg-[#faf8f4]/90";

  const ThemeButton = () => (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={darkMode ? "Light Mode" : "Dark Mode"}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${buttonBorder} ${accentText} ${hoverBg} transition duration-300`}
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <nav className={`sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b ${borderColor} ${navBackground} backdrop-blur-xl`}>
      <div className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-6 lg:px-8">

        <a
          href="#home"
          onClick={closeMenu}
          className={`group flex min-w-0 shrink items-center gap-2.5 text-xl font-semibold tracking-tight ${navText}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#76533d] text-white transition duration-300 group-hover:rotate-[-6deg]">
            <Coffee size={20} strokeWidth={1.7} />
          </span>

          <span className="whitespace-nowrap">
            CAFFIO<span className="text-[#a47d5e]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`group relative flex items-center gap-2 py-2 text-[13px] font-medium ${mutedText} transition-colors duration-300`}
            >
              {link.name === "Favorites" && (
                <Heart size={15} strokeWidth={1.7} />
              )}

              {link.name}

              {link.name === "Favorites" && (
                <span className={`flex h-5 min-w-5 items-center justify-center rounded-full ${softBg} px-1.5 text-[10px] font-semibold ${accentText}`}>
                  {favoritesCount}
                </span>
              )}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#a47d5e] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <ThemeButton />

          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out"
            title="Sign out"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${buttonBorder} ${accentText} ${hoverBg} transition`}
          >
            <LogOut size={18} />
          </button>

          <a
            href="#explore"
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#76533d] px-5 py-3 text-xs font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#5d402f] hover:shadow-lg hover:shadow-[#76533d]/15"
          >
            <Search size={15} />
            Find a Café
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <ThemeButton />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${buttonBorder} ${accentText} ${hoverBg} transition`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={`w-full max-w-full overflow-x-clip border-t ${borderColor} ${darkMode ? "bg-[#1c1714]" : "bg-[#faf8f4]"} px-5 py-6 shadow-lg sm:px-6 md:hidden`}>
          <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${accentText} ${hoverBg} transition`}
              >
                <span className="flex items-center gap-3">
                  {link.name === "Favorites" && <Heart size={17} />}
                  {link.name}
                </span>

                {link.name === "Favorites" && (
                  <span className={`flex h-6 min-w-6 items-center justify-center rounded-full ${softBg} px-2 text-xs font-semibold`}>
                    {favoritesCount}
                  </span>
                )}
              </a>
            ))}

            <a
              href="#explore"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#76533d] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#5d402f]"
            >
              <Search size={16} />
              Find a Café
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={signOut}
              className={`flex items-center justify-center gap-2 rounded-xl border ${buttonBorder} px-5 py-4 text-sm font-semibold ${accentText}`}
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;