import { RevealOnScroll } from "../RevealOnScroll";

const contacts = [
  {
    label: "Personal Email",
    value: "and.perna99@gmail.com",
    href: "mailto:and.perna99@gmail.com",
  },
  {
    label: "Professional Email",
    value: "andrea.perna@irisa.fr",
    href: "mailto:andrea.perna@irisa.fr",
  },
  {
    label: "Mobile Phone",
    value: "+39 3801093879",
    href: "tel:+393801093879",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/andrea-perna",
    href: "https://www.linkedin.com/in/andrea-perna-4aa6191b1/",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/AndreaPerna99",
    href: "https://github.com/AndreaPerna99",
    external: true,
  },
  {
    label: "Location",
    value: "Rennes, France",
  },
];

const cardClass = "block p-5 rounded-xl border border-white/10";

export const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Contact
          </h2>

          {/* Each contact is a card; the whole card is clickable (Location is plain text) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {contacts.map(({ label, value, href, external }) => {
              const content = (
                <>
                  <span className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">
                    {label}
                  </span>
                  <span className={`break-all ${href ? "text-blue-400" : "text-gray-100"}`}>
                    {value}
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className={`${cardClass} hover:-translate-y-1 hover:border-blue-500/30 transition`}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className={cardClass}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
