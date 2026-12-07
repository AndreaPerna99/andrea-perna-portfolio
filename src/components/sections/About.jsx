import { Fragment } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

const education = [
  {
    degree: "Ph.D.",
    field: "Mechatronics, Robotics and Automation Engineering",
    school: "Université de Rennes, France",
    date: "Nov 2025 – Present",
    thesis:
      "Coordination of Heterogeneous Multi-Robot Systems for Multi-Objective Missions",
    supervisor: "Dr. Paolo Robuffo Giordano",
    coSupervisors: ["Dr. Esteban Restrepo"],
  },
  {
    degree: "Master's Degree (International)",
    field: "Automation Engineering",
    school: "University of Bologna, Italy",
    date: "Sep 2022 – Oct 2025",
    note: "Final grade: 110/110 with honours",
    thesis:
      "Development of a Log Analyzer Framework for Real-Time and Post-Flight Anomaly Detection in PX4-Based UAVs",
    supervisor: "Prof. Giuseppe Notarstefano",
    coSupervisors: [
      "Dr. Fabrizio Schiano",
      "Michele Marolla",
      "Alice Rosetti",
    ],
  },
  {
    degree: "Bachelor's Degree",
    field: "Electronic and Computer Engineering",
    school: "University of Ferrara, Italy",
    date: "Sep 2018 – Mar 2022",
    note: "Final grade: 100/110",
    thesis:
      "Development of remote control software for a digital microwave oscilloscope",
    supervisor: "Prof. Valeria Vadalà",
    coSupervisors: ["Dr. Ing. Gianni Bosi"],
  },
  {
    degree: "Technical High School Diploma",
    field: "Electronics and Telecommunications",
    school: "ITIS Giordano Bruno, Bologna, Italy",
    date: "Jul 2018",
    note: "Final grade: 84/100",
    thesis: "Development of an Arduino-Based Brushless Motor RC Car",
    supervisor: "Prof. Piero Pasotti",
  },
];

const languages = [
  { name: "Italian", level: "Native" },
  { name: "English", level: "Proficient" },
  { name: "French", level: "Intermediate" },
];

const experiences = [
  {
    title: "Ph.D. Student – Rainbow Team",
    place: "IRISA/CNRS, Rennes, France",
    date: "Nov 2025 – Present",
    details: (
      <p>
        PhD researcher working on the coordination and control of heterogeneous
        multi-robot systems: design and analysis of distributed control
        algorithms, developed and validated in simulation and on robotic
        platforms.
      </p>
    ),
  },
  {
    title: "Master's Thesis at Leonardo Labs",
    place: "Leonardo Labs, Rome, Italy",
    date: "Mar – Sep 2025",
    details: (
      <p>
        Developed a real-time LogAnalyzer for anomaly detection in autonomous
        drones, using a hybrid rule-based and ML approach, and engineered a
        modular Python-based data pipeline for real-time telemetry analysis
        during flights. Gained experience in PX4, ROS2, Docker, Git and
        real-time data processing.
      </p>
    ),
  },
  {
    title: "Embedded Systems Engineer",
    place: "Fuga Impossibile Escape Room, Bologna, Italy",
    date: "Aug 2024 – Mar 2025",
    details: (
      <p>
        Developed an Arduino-based escape room with sensor-driven gameplay,
        designing custom PCBs for the embedded game logic and integrating
        sensors and actuators for interactive puzzles.
      </p>
    ),
  },
  {
    title: "Mathematics Lecturer",
    place: "Aldini Valeriani Technical Institute, Bologna, Italy",
    date: ["Aug – Sep 2025", "Aug – Sep 2023"],
    details: (
      <p>
        Taught a 60-hour math course for first-year high school students,
        fostering collaboration through problem-solving and puzzles.
      </p>
    ),
  },
  {
    title: "Private Tutor",
    place: "Superprof · Self-employed, remote",
    date: "Mar 2022 – Jun 2025",
    details: (
      <p>
        Private tutor in Mathematics, Electronics, Robotics, and Computer
        Science for high school and undergraduate students.
      </p>
    ),
  },
  {
    title: "Bachelor's Thesis at ETLab",
    place: "ETLab, University of Ferrara, Italy",
    date: "Nov 2021 – Mar 2022",
    details: (
      <p>
        Developed remote-control software for a Tektronix microwave
        oscilloscope using LabVIEW and VISA, enabling advanced data saving and
        full-featured remote interaction.
      </p>
    ),
  },
];

// Awards first, then certifications
const certifications = [
  {
    name: "3rd Place – Multi-Robot Challenge",
    issuer: "IEEE RAS Summer School, Prague",
    date: "Aug 2026",
  },
  { name: "IELTS Level B2", issuer: "IELTS Official", date: "May 2022" },
  { name: "Black Belt in Shotokan Karate", issuer: "FIKTA Lombardia", date: "May 2021" },
];

const cardClass =
  "p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition";
const pillClass =
  "text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 py-1 px-3 rounded-full";

export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>

          {/* Education: four cards, two per row */}
          <h3 className="text-xl font-bold mb-6">🎓 Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map(
              ({ degree, field, school, date, note, thesis, supervisor, coSupervisors }) => (
                <div key={degree} className={`h-full flex flex-col ${cardClass}`}>
                  <span className={`self-start mb-3 ${pillClass}`}>{date}</span>
                  {/* Line 1: the qualification, line 2: the subject */}
                  <h4 className="font-bold text-gray-100">{degree}</h4>
                  <p className="text-gray-200">{field}</p>
                  <p className="text-sm text-gray-400 mt-2">{school}</p>
                  {note && <p className="text-sm text-blue-300 mt-1">{note}</p>}
                  {/* Thesis and supervisors under a divider, at the bottom so they line up across a row */}
                  {thesis && (
                    <div className="mt-auto pt-4">
                      <div className="pt-4 border-t border-white/10 text-sm text-gray-400 space-y-1">
                        {thesis && (
                          <p>
                            <span className="text-gray-300 font-semibold">Thesis:</span>{" "}
                            {thesis}
                          </p>
                        )}
                        {supervisor && (
                          <p>
                            <span className="text-gray-300 font-semibold">Supervisor:</span>{" "}
                            {supervisor}
                          </p>
                        )}
                        {coSupervisors && (
                          <p>
                            <span className="text-gray-300 font-semibold">
                              {coSupervisors.length > 1 ? "Co-supervisors:" : "Co-supervisor:"}
                            </span>{" "}
                            {/* Each name stays on one line; the space after each comma sits
                                outside the no-wrap span, so the list can wrap between names */}
                            {coSupervisors.map((name, i) => (
                              <Fragment key={name}>
                                <span className="whitespace-nowrap">
                                  {name}
                                  {i < coSupervisors.length - 1 && ","}
                                </span>
                                {i < coSupervisors.length - 1 && " "}
                              </Fragment>
                            ))}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </RevealOnScroll>

        {/* Languages: short cards, same style as Education */}
        <RevealOnScroll>
          <h3 className="text-xl font-bold mt-16 mb-6">🌍 Languages</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {languages.map(({ name, level }) => (
              <div key={name} className={cardClass}>
                <h4 className="font-bold text-gray-100">{name}</h4>
                <p className="text-sm text-blue-300 mt-1">{level}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Experience: a vertical timeline, dates in their own column on wide screens */}
        <h3 className="text-xl font-bold mt-16 mb-8">💼 Experience</h3>
        <ol>
          {experiences.map(({ title, place, date, details }, index) => {
            const isLast = index === experiences.length - 1;
            // A date can be a list (repeated periods): one per line in the column, joined on phones
            const dates = [date].flat();
            return (
              <li key={title}>
                <RevealOnScroll>
                  <div className="md:grid md:grid-cols-[10.5rem_1fr] md:gap-8">
                    <div className="hidden md:block text-right whitespace-nowrap pt-0.5 text-sm font-mono font-semibold text-blue-400">
                      {dates.map((d) => (
                        <div key={d}>{d}</div>
                      ))}
                    </div>
                    <div
                      className={`relative pl-8 border-l border-white/15 ${
                        isLast ? "pb-2" : "pb-10"
                      }`}
                    >
                      <span className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
                      <span className={`md:hidden inline-block mb-2 ${pillClass}`}>
                        {dates.join(", ")}
                      </span>
                      <h4 className="font-bold text-gray-100">{title}</h4>
                      <p className="text-sm text-gray-500 mb-2">{place}</p>
                      <div className="text-sm text-gray-400 leading-relaxed md:text-justify">
                        {details}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              </li>
            );
          })}
        </ol>

        {/* Awards & certifications: short cards, same style as Languages */}
        <RevealOnScroll>
          <h3 className="text-xl font-bold mt-16 mb-6">📜 Awards &amp; Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map(({ name, issuer, date }) => (
              <div key={name} className={cardClass}>
                <h4 className="font-bold text-gray-100">{name}</h4>
                <p className="text-sm text-gray-400 mt-1">{issuer}</p>
                <p className="text-sm text-blue-300 mt-1">{date}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
