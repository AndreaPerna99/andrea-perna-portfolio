import { navLinks } from "./navLinks";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const close = () => setMenuOpen(false);
  // While closed, the menu is invisible: keep it out of keyboard and screen-reader navigation
  const tabIndex = menuOpen ? 0 : -1;

  return (
    <div
      aria-hidden={!menuOpen}
      className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
        menuOpen
          ? "h-screen opacity-100 pointer-events-auto"
          : "h-0 opacity-0 pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={close}
        tabIndex={tabIndex}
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
          tabIndex={tabIndex}
          className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {label}
        </a>
      ))}
    </div>
  );
};
