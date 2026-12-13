import { RevealOnScroll } from "../RevealOnScroll";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";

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
];

const cardClass = "block p-5 rounded-xl border border-white/10";

export const Contact = () => (
  <Section id="contact" className="text-center">
    <RevealOnScroll>
      <SectionTitle>Contact</SectionTitle>
      <p className="-mt-8 mb-10 text-gray-400">Based in Rennes, France</p>

      {/* Each contact is a card, and the whole card is clickable */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {contacts.map(({ label, value, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className={`${cardClass} hover:-translate-y-1 hover:border-blue-500/30 transition`}
          >
            <span className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">
              {label}
            </span>
            <span className="break-all text-blue-400">{value}</span>
          </a>
        ))}
      </div>
    </RevealOnScroll>
  </Section>
);
