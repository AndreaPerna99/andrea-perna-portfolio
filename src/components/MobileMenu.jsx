import { navLinks } from "./navLinks";

// Full-screen menu for phones and tablets, opened with the ☰ button in the Navbar.
// Open, it fills the visible screen (h-dvh follows the phone browser's address bar).
// Closed, `invisible` also takes it out of clicks, keyboard, screen readers and
// find-in-page; it switches only after the fade-out, so closing still animates.
export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const close = () => setMenuOpen(false);

  return (
    <div
      id="mobile-menu"
      className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
        menuOpen ? "h-dvh opacity-100 visible" : "h-0 opacity-0 invisible"
      }`}
    >
      <button
        type="button"
        onClick={close}
        className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer"
        aria-label="Close menu"
      >
        &times;
      </button>

      {navLinks.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          onClick={close}
          className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {label}
        </a>
      ))}
    </div>
  );
};
