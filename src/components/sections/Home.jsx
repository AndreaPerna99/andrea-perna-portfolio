import { RevealOnScroll } from "../RevealOnScroll";
import { CV_URL } from "../../constants";

export const Home = () => {
  return (
    // min-h-svh: the height of the screen with the phone browser's address bar
    // showing, so the content is centred in what is actually visible (min-h-screen
    // also counts the area under the bar and pushes it down). It does not change
    // while scrolling, so nothing jumps. pt-16 keeps clear of the fixed menu bar.
    <section
      id="home"
      className="min-h-svh pt-16 flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4 py-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-tight">
            Andrea Perna
          </h1>

          <p className="text-gray-100 text-base mb-8 max-w-xl mx-auto">
            I&apos;m an Italian automation engineer with a strong foundation in robotics
            and a passion for building intelligent systems. I love turning complex
            ideas into real, working solutions. I&apos;m a Ph.D. researcher in the <em>Rainbow</em>{" "}
            team at IRISA/CNRS in Rennes, France, working on the coordination and
            control of heterogeneous multi-robot systems.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#about"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              Discover my work
            </a>
            <a
              href={CV_URL}
              download
              className="border border-blue-500/60 text-blue-300 py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:bg-blue-500/10"
            >
              Download CV
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
