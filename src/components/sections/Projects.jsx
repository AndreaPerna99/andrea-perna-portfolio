import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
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

  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-4 break-words">
        <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Projects
        </h2>

        {/* The two cards in a row share its height; each row fits its own text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <RevealOnScroll key={project.title}>
              <div className="h-full flex flex-col p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.description}</p>

                {/* Technologies and link under a divider, at the bottom so they line up across a row */}
                <div className="mt-auto pt-4 border-t border-white/10">
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono uppercase tracking-wider text-gray-500">
                    {project.tech.map((tech) => (
                      <li key={tech} className="flex items-center gap-2 whitespace-nowrap">
                        <span className="w-1 h-1 rounded-full bg-blue-500/70" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-4 h-4"
                      >
                        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                      View on GitHub
                    </a>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
