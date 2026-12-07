import { RevealOnScroll } from "../RevealOnScroll";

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

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillGroups.map(({ icon, title, skills }) => (
              <div
                key={title}
                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition"
              >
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
        </div>
      </RevealOnScroll>
    </section>
  );
};
