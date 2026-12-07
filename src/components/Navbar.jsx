import { useEffect } from "react";
import { navLinks } from "./navLinks";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  // Stop the page from scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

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
            className="text-2xl leading-none text-white cursor-pointer z-40 lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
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
