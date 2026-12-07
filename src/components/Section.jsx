// Page section with the site's standard spacing and width.
// `id` is the anchor the menu links to; `className` adds to the inner container.
export const Section = ({ id, className = "", children }) => (
  <section id={id} className="py-20">
    <div className={`max-w-5xl mx-auto px-4 ${className}`}>{children}</div>
  </section>
);
