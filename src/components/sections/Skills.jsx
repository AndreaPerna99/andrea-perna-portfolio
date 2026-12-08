// Hidden from the site (the skills are listed in the CV); kept here so it can come back.
// To show it again: render <Skills /> after <About /> in App.jsx, and add
// { href: "#skills", label: "Skills" } after About in components/navLinks.js.
import { RevealOnScroll } from "../RevealOnScroll";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { card } from "../../theme";

const skillGroups = [
  {
    icon: "🤖",
    title: "Robotics",
    skills: ["ROS2", "Arduino", "PX4", "VXWorks", "PCB", "LabVIEW", "MATLAB", "Simulink", "Docker", "Git", "20Sim", "Raspberry Pi"],
  },
  {
    icon: "🧠",
    title: "Artificial Intelligence",
    skills: ["Sklearn", "TensorFlow", "PyTorch", "Pandas", "OpenCV", "Numpy"],
  },
  {
    icon: "💻",
    title: "Programming Languages",
    skills: ["Python", "C", "Java", "C++/C#", "JavaScript", "HTML/CSS"],
  },
  {
    icon: "🎮",
    title: "Game Development & Visualization",
    skills: ["Unity", "Unreal Engine", "Blender", "Manim", "Matplotlib"],
  },
];

export const Skills = () => (
  <Section id="skills">
    <RevealOnScroll>
      <SectionTitle>Skills</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map(({ icon, title, skills }) => (
          <div key={title} className={card}>
            <h3 className="text-lg font-bold mb-5 text-center">
              <span className="mr-2">{icon}</span>
              {title}
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="py-1.5 px-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 text-sm hover:border-blue-500/40 hover:text-blue-300 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </RevealOnScroll>
  </Section>
);
