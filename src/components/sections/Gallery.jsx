import bachelorDegree from "../../assets/bachelor.jpg";
import leonardoLabs from "../../assets/leonardolabs.jpg";
import masterDegree from "../../assets/master.jpg";
import InriaRennes from "../../assets/rennes2.jpg";

import { RevealOnScroll } from "../RevealOnScroll";

export const Gallery = () => {
  // All photos are shown in the same 3:4 frame; `position` picks which part of a photo stays in view
  const items = [
    {
      img: bachelorDegree,
      position: "45% 50%",
      alt: "Bachelor's degree graduation, University of Ferrara",
      caption: "🎓 Bachelor's Degree – 2022",
    },
    {
      img: leonardoLabs,
      alt: "Andrea Perna at Leonardo Labs",
      caption: "🛰️ Leonardo Labs – 2025",
    },
    {
      img: masterDegree,
      alt: "Master's degree graduation, University of Bologna",
      caption: "🎓 Master's Degree – 2025",
    },
    {
      img: InriaRennes,
      alt: "Andrea Perna at Inria/IRISA in Rennes",
      caption: "🚀 Inria/IRISA – 2025",
    },
  ];

  return (
    <section id="gallery" className="py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {items.map(({ img, alt, caption, position = "50% 50%" }) => (
            <RevealOnScroll key={img}>
              <div className="flex flex-col items-center">
                <div className="w-full aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <img
                    src={img}
                    alt={alt}
                    loading="lazy"
                    style={{ objectPosition: position }}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-gray-400 text-sm">{caption}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
