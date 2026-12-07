import { RevealOnScroll } from "../RevealOnScroll";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { GitHubIcon } from "../GitHubIcon";
import { card } from "../../theme";

// In display order. `tech` is listed at the bottom of each card, under a divider.
const projects = [
  {
    title: "LogAnalyzer for Anomaly Detection in Autonomous Drones",
    github: "https://github.com/andreaperna99/loganalyzer-drones",
    description:
      "Developed a real-time LogAnalyzer leveraging PX4 telemetry, combining a rule-based layer for structured anomaly detection with machine learning techniques for outlier identification. Enabled in-flight behavioral adaptation in autonomous drones during missions.",
    tech: ["Python", "PX4", "Git", "Docker", "Pandas", "Scikit-learn", "Outliers Detection"],
  },
  {
    title: "Distributed Multi-Robot Search and Rescue Operations Using Aggregative Optimization and BDI Agents in a Multi-Room House Environment",
    github: "https://github.com/andreaperna99/multi-robot-sar",
    description:
      "Designed a distributed multi-robot SAR system using BDI agents and aggregative optimization. Robots explored a multi-room house, located and escorted survivors, and dispatched an autonomous ambulance, maintaining formation and obstacle avoidance in mission-critical scenarios.",
    tech: ["Python", "ROS2", "BDI", "Gazebo"],
  },
  {
    title: "Electronic Arduino-Based Escape Room Development",
    github: "https://github.com/andreaperna99/arduino-escape-room",
    description:
      "Built a fully interactive Arduino-based escape room with electronic puzzles, custom PCBs, and embedded software. Designed the full experience from storyline to hardware and gameplay logic, using sensors and actuators for immersive automation.",
    tech: ["Arduino", "PCB Design", "C++", "Eagle"],
  },
  {
    title: "Distributed Multi-Robot Corridor Navigation Using ROS2",
    github: "https://github.com/andreaperna99/multi-robot-corridor",
    description:
      "Developed a ROS2-based distributed control framework for coordinated robot formation in corridor environments using Aggregative Tracking. Ensured decentralized target pursuit, collision avoidance, and real-time state monitoring through RViz visualization.",
    tech: ["ROS2", "Python", "Distributed Systems", "Aggregative Optimization"],
  },
  {
    title: "3D Stereo Reconstruction & Depth Estimation in Robot Navigation",
    github: "https://github.com/andreaperna99/stereo-depth-robot",
    description:
      "Developed a stereo vision system for autonomous navigation using SGBM and chessboard-based sparse matching. Enabled real-time obstacle distance estimation, safety alerts, and accurate dimensioning for reliable collision avoidance.",
    tech: ["OpenCV", "Python", "StereoSGBM", "Camera Calibration"],
  },
  {
    title: "Modeling and Simulation of a UR5 Robot Manipulator",
    github: "https://github.com/andreaperna99/ur5-modeling",
    description:
      "Modeled the UR5 robotic arm in 20Sim using bond graphs and energy-based dynamics. Simulated joint behavior and torque response with PID control via twists, wrenches, and Euler-based equations.",
    tech: ["20Sim", "URDF", "SimMechanics"],
  },
  {
    title: "Distributed Classification via Logistic Regression",
    github: "https://github.com/andreaperna99/distributed-logreg",
    description:
      "Designed a fully distributed logistic regression system using Gradient Tracking, where agents collaboratively learned a global decision function without data sharing by exchanging local gradients and reaching consensus over a communication network.",
    tech: ["Python", "Logistic Regression", "Distributed Systems", "Gradient Tracking"],
  },
  {
    title: "Autonomous and Mobile Sanitize Robot: SLAM-Based Navigation and Control in a Multi-Room House Environment",
    github: "https://github.com/andreaperna99/autonomous-sanitize-robot",
    description:
      "Developed a fully autonomous sanitizer robot using ROS2 for multi-room environments. The system performs SLAM-based mapping and localization, plans paths to room centers, and executes complete coverage using Boustrophedon decomposition. Simulated in Gazebo with real-time visualization in Rviz.",
    tech: ["ROS2", "SLAM", "Python", "TurtleBot", "Gazebo", "Rviz"],
  },
  {
    title: "Optimal Control of a Quadrotor with Suspended Load",
    github: "https://github.com/andreaperna99/optimal-control-quadrotor",
    description:
      "Designed an optimal controller for a quadrotor with suspended load by computing state-input trajectories via Newton's method. Implemented LQR and MPC strategies to track reference profiles (step and poly5), ensuring dynamic feasibility and cost efficiency.",
    tech: ["Python", "Optimization", "MPC"],
  },
  {
    title: "Business Plan for FitFlow Innovative Startup",
    github: "https://github.com/andreaperna99/fitflow-business-plan",
    description:
      "Prepared a comprehensive business model and go-to-market strategy for FitFlow, an innovative digital wellness startup offering personalized coaching through a tech-driven platform. Included financial projections, competitive analysis, and growth roadmap.",
    tech: ["Business Planning", "Market Analysis"],
  },
  {
    title: "Logistic Regression on Multi-Class Classification Problem",
    github: "https://github.com/andreaperna99/learning-estimation-dynamical-systems",
    description:
      "Designed and implemented a multi-class logistic regression (one-vs-all) classifier using Newton-Raphson optimization in MATLAB, achieving high accuracy classification across four classes by modeling decision boundaries and minimizing logistic loss functions.",
    tech: ["MATLAB", "Logistic Regression", "Classification"],
  },
  {
    title: "System Identification of an Unknown AR Model",
    github: "https://github.com/andreaperna99/learning-estimation-dynamical-systems",
    description:
      "Performed black-box system identification of a discrete-time AR model using least squares estimation in MATLAB, selecting model structure and order via statistical criteria and validating reconstruction accuracy through residual analysis.",
    tech: ["MATLAB", "System Identification", "Least Squares"],
  },
  {
    title: "Remote Control Software for a Digital Microwave Oscilloscope",
    github: "https://github.com/andreaperna99/oscilloscope-remote",
    description:
      "Developed a LabVIEW-based remote control interface for a Tektronix digital oscilloscope using VISA protocol, enabling full-featured automated acquisition, waveform analysis, and measurement logging.",
    tech: ["LabVIEW", "VISA", "Tektronix", "Oscilloscope"],
  },
  {
    title: "Arduino RC Car Software and Hardware Development",
    github: "https://github.com/andreaperna99/arduino-rc-car",
    description:
      "Designed and implemented the complete firmware and hardware architecture for an Arduino-powered RC car, featuring wireless control, obstacle detection with sensors, and autonomous navigation logic.",
    tech: ["Arduino", "C++", "Embedded Systems", "Wireless"],
  },
  {
    title: "CoinHunter – 3D Coin Collection Game",
    github: "https://github.com/andreaperna99/coin-hunter-3d-game",
    description:
      "Developed a 3D mini-game in Unity where the player collects coins in a dynamic environment, featuring custom 3D models created in Blender, real-time physics-based interactions, and fully scripted gameplay mechanics using C#.",
    tech: ["Unity", "C#", "Blender", "Game Design"],
  },
];

// Card: title, description, then technologies and the GitHub link under a divider.
// The divider block is pushed to the bottom, so it lines up across a row.
const ProjectCard = ({ title, description, tech, github }) => (
  <div className={`h-full flex flex-col ${card} hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]`}>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400 mb-6">{description}</p>

    <div className="mt-auto pt-4 border-t border-white/10">
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono uppercase tracking-wider text-gray-500">
        {tech.map((item) => (
          <li key={item} className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-1 h-1 rounded-full bg-blue-500/70" />
            {item}
          </li>
        ))}
      </ul>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          <GitHubIcon />
          View on GitHub
        </a>
      )}
    </div>
  </div>
);

export const Projects = () => (
  <Section id="projects" className="break-words">
    <SectionTitle>Projects</SectionTitle>

    {/* The two cards in a row share its height; each row fits its own text */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project) => (
        <RevealOnScroll key={project.title}>
          <ProjectCard {...project} />
        </RevealOnScroll>
      ))}
    </div>
  </Section>
);
