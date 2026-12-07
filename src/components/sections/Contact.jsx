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

// Label on top, value below; links are blue, plain text (Location) is white
const ContactContent = ({ label, value, isLink }) => (
  <>
    <span className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">
      {label}
    </span>
    <span className={`break-all ${isLink ? "text-blue-400" : "text-gray-100"}`}>{value}</span>
  </>
);

export const Contact = () => (
  <Section id="contact" className="text-center">
    <RevealOnScroll>
      <SectionTitle>Contact</SectionTitle>

      {/* Each contact is a card; the whole card is clickable (Location is plain text) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {contacts.map(({ label, value, href, external }) =>
          href ? (
            <a
              key={label}
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className={`${cardClass} hover:-translate-y-1 hover:border-blue-500/30 transition`}
            >
              <ContactContent label={label} value={value} isLink />
            </a>
          ) : (
            <div key={label} className={cardClass}>
              <ContactContent label={label} value={value} />
            </div>
          )
        )}
      </div>
    </RevealOnScroll>
  </Section>
);
