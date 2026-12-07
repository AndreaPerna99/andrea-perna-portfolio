import { useEffect } from "react";
import { navLinks } from "./navLinks";

// Width from which the full menu bar replaces the ☰ button (Tailwind's `lg`)
const DESKTOP_QUERY = "(min-width: 1024px)";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  // Stop the page from scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  // Close the mobile menu with Escape, and when the window grows wide enough for
  // the full menu bar (the ☰ button is hidden there, so it could not be closed)
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKeyDown = (event) => event.key === "Escape" && close();
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWidthChange = (event) => event.matches && close();

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onWidthChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onWidthChange);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            className="whitespace-nowrap text-sm sm:text-base md:text-lg font-mono font-semibold text-white tracking-tight"
          >
            Andrea&nbsp;Perna
            <span className="text-blue-400"> Automation Engineer</span>
          </a>

          <button
            type="button"
            className="text-2xl leading-none text-white cursor-pointer lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            &#9776;
          </button>

          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
