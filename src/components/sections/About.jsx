import { Fragment } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { card, pill } from "../../theme";

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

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
    grade: "Final grade: 110/110 with honours",
    thesis:
      "Development of a Log Analyzer Framework for Real-Time and Post-Flight Anomaly Detection in PX4-Based UAVs",
    supervisor: "Prof. Giuseppe Notarstefano",
    coSupervisors: ["Dr. Fabrizio Schiano", "Michele Marolla", "Alice Rosetti"],
  },
  {
    degree: "Bachelor's Degree",
    field: "Electronic and Computer Engineering",
    school: "University of Ferrara, Italy",
    date: "Sep 2018 – Mar 2022",
    grade: "Final grade: 100/110",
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
    grade: "Final grade: 84/100",
    thesis: "Development of an Arduino-Based Brushless Motor RC Car",
    supervisor: "Prof. Piero Pasotti",
  },
];

const languages = [
  { name: "Italian", level: "Native" },
  { name: "English", level: "Proficient" },
  { name: "French", level: "Intermediate" },
];

// Newest first. `date` can be a list for repeated periods (shown one per line).
const experiences = [
  {
    title: "Ph.D. Student – Rainbow Team",
    place: "IRISA/CNRS, Rennes, France",
    date: "Nov 2025 – Present",
    description:
      "PhD researcher working on the coordination and control of heterogeneous multi-robot systems: design and analysis of distributed control algorithms, developed and validated in simulation and on robotic platforms.",
  },
  {
    title: "Master's Thesis at Leonardo Labs",
    place: "Leonardo Labs, Rome, Italy",
    date: "Mar – Sep 2025",
    description:
      "Developed a real-time LogAnalyzer for anomaly detection in autonomous drones, using a hybrid rule-based and ML approach, and engineered a modular Python-based data pipeline for real-time telemetry analysis during flights. Gained experience in PX4, ROS2, Docker, Git and real-time data processing.",
  },
  {
    title: "Embedded Systems Engineer",
    place: "Fuga Impossibile Escape Room, Bologna, Italy",
    date: "Aug 2024 – Mar 2025",
    description:
      "Developed an Arduino-based escape room with sensor-driven gameplay, designing custom PCBs for the embedded game logic and integrating sensors and actuators for interactive puzzles.",
  },
  {
    title: "Mathematics Lecturer",
    place: "Aldini Valeriani Technical Institute, Bologna, Italy",
    date: ["Aug – Sep 2025", "Aug – Sep 2023"],
    description:
      "Taught a 60-hour math course for first-year high school students, fostering collaboration through problem-solving and puzzles.",
  },
  {
    title: "Private Tutor",
    place: "Superprof · Self-employed, remote",
    date: "Mar 2022 – Jun 2025",
    description:
      "Private tutor in Mathematics, Electronics, Robotics, and Computer Science for high school and undergraduate students.",
  },
  {
    title: "Bachelor's Thesis at ETLab",
    place: "ETLab, University of Ferrara, Italy",
    date: "Nov 2021 – Mar 2022",
    description:
      "Developed remote-control software for a Tektronix microwave oscilloscope using LabVIEW and VISA, enabling advanced data saving and full-featured remote interaction.",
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

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------

const Subheading = ({ className, children }) => (
  <h3 className={`text-xl font-bold ${className}`}>{children}</h3>
);

// "Label: value" line, as used for thesis and supervisors
const LabeledLine = ({ label, children }) => (
  <p>
    <span className="text-gray-300 font-semibold">{label}:</span> {children}
  </p>
);

// Comma-separated names. Each name stays on one line; the space after each
// comma sits outside the no-wrap span, so the list can still wrap between names.
const NameList = ({ names }) =>
  names.map((name, i) => {
    const isLast = i === names.length - 1;
    return (
      <Fragment key={name}>
        <span className="whitespace-nowrap">
          {name}
          {!isLast && ","}
        </span>
        {!isLast && " "}
      </Fragment>
    );
  });

const EducationCard = ({ degree, field, school, date, grade, thesis, supervisor, coSupervisors }) => (
  <div className={`h-full flex flex-col ${card}`}>
    <span className={`self-start mb-3 ${pill}`}>{date}</span>
    {/* Line 1: the qualification, line 2: the subject */}
    <h4 className="font-bold text-gray-100">{degree}</h4>
    <p className="text-gray-200">{field}</p>
    <p className="text-sm text-gray-400 mt-2">{school}</p>
    {grade && <p className="text-sm text-blue-300 mt-1">{grade}</p>}

    {/* Thesis and supervisors under a divider, at the bottom so they line up across a row */}
    {(thesis || supervisor) && (
      <div className="mt-auto pt-4">
        <div className="pt-4 border-t border-white/10 text-sm text-gray-400 space-y-1">
          {thesis && <LabeledLine label="Thesis">{thesis}</LabeledLine>}
          {supervisor && <LabeledLine label="Supervisor">{supervisor}</LabeledLine>}
          {coSupervisors && (
            <LabeledLine label={coSupervisors.length > 1 ? "Co-supervisors" : "Co-supervisor"}>
              <NameList names={coSupervisors} />
            </LabeledLine>
          )}
        </div>
      </div>
    )}
  </div>
);

// One entry of the timeline: dates in their own column on wide screens, as a label on phones
const TimelineItem = ({ title, place, date, description, isLast }) => {
  const dates = [date].flat();
  return (
    <div className="md:grid md:grid-cols-[10.5rem_1fr] md:gap-8">
      <div className="hidden md:block text-right whitespace-nowrap pt-0.5 text-sm font-mono font-semibold text-blue-400">
        {dates.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className={`relative pl-8 border-l border-white/15 ${isLast ? "pb-2" : "pb-10"}`}>
        <span className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
        <span className={`md:hidden inline-block mb-2 ${pill}`}>{dates.join(", ")}</span>
        <h4 className="font-bold text-gray-100">{title}</h4>
        <p className="text-sm text-gray-500 mb-2">{place}</p>
        <p className="text-sm text-gray-400 leading-relaxed md:text-justify">{description}</p>
      </div>
    </div>
  );
};

// Short card: a title, an optional grey line and a blue line (languages, certifications)
const InfoCard = ({ title, detail, accent }) => (
  <div className={card}>
    <h4 className="font-bold text-gray-100">{title}</h4>
    {detail && <p className="text-sm text-gray-400 mt-1">{detail}</p>}
    <p className="text-sm text-blue-300 mt-1">{accent}</p>
  </div>
);

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export const About = () => (
  <Section id="about">
    <RevealOnScroll>
      <SectionTitle>About Me</SectionTitle>

      <Subheading className="mb-6">🎓 Education</Subheading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {education.map((entry) => (
          <EducationCard key={entry.degree} {...entry} />
        ))}
      </div>
    </RevealOnScroll>

    <RevealOnScroll>
      <Subheading className="mt-16 mb-6">🌍 Languages</Subheading>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {languages.map(({ name, level }) => (
          <InfoCard key={name} title={name} accent={level} />
        ))}
      </div>
    </RevealOnScroll>

    {/* Each timeline entry reveals on its own as it scrolls into view */}
    <Subheading className="mt-16 mb-8">💼 Experience</Subheading>
    <ol>
      {experiences.map((entry, index) => (
        <li key={entry.title}>
          <RevealOnScroll>
            <TimelineItem {...entry} isLast={index === experiences.length - 1} />
          </RevealOnScroll>
        </li>
      ))}
    </ol>

    <RevealOnScroll>
      <Subheading className="mt-16 mb-6">📜 Awards &amp; Certifications</Subheading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certifications.map(({ name, issuer, date }) => (
          <InfoCard key={name} title={name} detail={issuer} accent={date} />
        ))}
      </div>
    </RevealOnScroll>
  </Section>
);
