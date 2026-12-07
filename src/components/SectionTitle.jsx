import { gradientText } from "../theme";

// The large centred title at the top of each section
export const SectionTitle = ({ children }) => (
  <h2 className={`text-3xl font-bold mb-12 text-center ${gradientText}`}>
    {children}
  </h2>
);
