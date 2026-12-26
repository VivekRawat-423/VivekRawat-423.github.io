// Edit this file to update your portfolio content.
export const profile = {
  name: "Vivek Rawat",
  role: "Engineering student · Robotics & embedded systems",
  location: "IIT Madras, India",
  email: "YOUR_EMAIL@example.com",
  github: "https://github.com/YOUR_GITHUB_USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN/",
  resume: "./resume.pdf",
  intro:
    "I build interactive machines by bringing together mechanical design, electronics and embedded software. I’m interested in systems that behave reliably in the real world — with noisy sensors, tight timing and physical constraints.",
  availability: "Open to research internships and engineering collaborations",
};

export const projects = [
  {
    number: "01",
    name: "VECTRA-X",
    type: "Human-machine interface",
    summary: "A custom force-sensing HOTAS controller for flight simulation, designed around predictable, low-latency input.",
    tags: ["RP2040", "USB HID", "Load cells", "FreeRTOS"],
    accent: "mint",
    status: "Featured",
    overview:
      "VECTRA-X explores a force-sensing alternative to conventional joystick mechanics. The controller translates measured force into responsive simulator inputs while keeping acquisition and USB reporting behaviour deterministic.",
    contribution:
      "Controller architecture, embedded firmware, sensor integration, input processing and reliability handling.",
    details: [
      "RP2040-based controller architecture with two load-cell sensing channels.",
      "24-bit ADC-based force acquisition and calibrated input processing.",
      "USB HID reports designed around a fixed 1 ms reporting schedule.",
      "Filtering, deadzone compensation, hysteresis and response shaping.",
      "Timeout and recovery handling for robust operation.",
    ],
    note: "The current design direction uses HX717-class 320 SPS converters; earlier prototypes used HX711 modules. Update this section as the hardware revision is finalized.",
  },
  {
    number: "02",
    name: "Differential-drive robot",
    type: "Mobile robotics",
    summary: "A compact two-wheel robot platform for closed-loop motion, encoder feedback and future autonomy experiments.",
    tags: ["ESP32", "DRV8833", "AS5600", "PID"],
    accent: "blue",
    overview:
      "A small differential-drive platform developed as a testbed for motor control, wheel-speed measurement and odometry. The intended progression is from reliable low-level control to heading hold and path following.",
    contribution:
      "Embedded control architecture, motor-driver integration, encoder interfacing and firmware development.",
    details: [
      "ESP32-based control using a DRV8833 dual H-bridge.",
      "N20 geared motors with AS5600 magnetic angle sensing.",
      "Independent I²C encoder connections for wheel feedback.",
      "Planned development: speed PID, straight-line heading hold, odometry and path following.",
    ],
    note: "Describe completed functionality separately from planned features when publishing your build log.",
  },
  {
    number: "03",
    name: "Layika — Tabla Glove",
    type: "Wearable musical interface",
    summary: "A wearable interface concept that connects hand gestures and physical interaction with digital musical expression.",
    tags: ["Wearable", "Embedded systems", "Interaction design"],
    accent: "orange",
    overview:
      "Layika is a wearable musical interface developed around a glove form factor. The project combines a back-of-hand electronics module, a quick-disconnect housing concept and a companion dongle.",
    contribution:
      "Contributed to the interactive hardware system and its physical/electronic implementation.",
    details: [
      "Wearable back-of-hand main module.",
      "Quick-disconnect housing and companion dongle concept.",
      "Focus on practical wearability, physical interaction and system integration.",
    ],
    note: "Add your own prototype photographs, demo video and exact contribution details before publication.",
  },
  {
    number: "04",
    name: "Robo Rumble: Cloud Connect",
    type: "Hybrid robotics event · CHI 2026",
    summary: "A hybrid robotics event concept using remotely accessible robots to support participation and connection in online learning.",
    tags: ["Robotics", "MQTT", "WebRTC", "HCI"],
    accent: "purple",
    status: "Research",
    overview:
      "A hybrid robotics event that connected remote participants to physical sumo robots through a networked control and video experience. The work examines how hands-on collaborative events can support engagement in online learning contexts.",
    contribution:
      "Co-authored research and contributed to the event/system work. The project used two CAD-designed, 3D-printed sumo robots with cameras, MQTT messaging and browser-based video/control tools.",
    details: [
      "Two custom 3D-printed sumo robots with onboard cameras.",
      "MQTT-based communication and WebRTC/Video Ninja video workflow.",
      "Keyboard control interface using W/A/S/D.",
      "Study with 30 students, including participants/spectators and a comparison group.",
    ],
    note: "Use the final published paper for exact study statistics, author order and citation details.",
  },
  {
    number: "05",
    name: "Robotic gripper",
    type: "Mechanical design",
    summary: "A compact servo-actuated gripper exploring synchronized rack-and-pinion motion and a small vertical lift.",
    tags: ["Fusion 360", "Mechanisms", "3D printing", "Servo"],
    accent: "yellow",
    overview:
      "A mechanical design exercise focused on converting servo rotation into coordinated jaw motion, with a separate rack-and-pinion stage considered for vertical travel.",
    contribution:
      "Mechanical CAD, gear/rack layout, component integration and prototype-oriented design.",
    details: [
      "Opposed rack mechanism driven by a central pinion for jaw movement.",
      "Exploration of gear module, tooth count and pressure-angle trade-offs.",
      "Separate compact rack-and-pinion concept for a roughly 30 mm vertical travel stage.",
      "Designed with 3D-printable construction in mind.",
    ],
    note: "Add final CAD screenshots, dimensions, actuator model and test results once validated.",
  },
  {
    number: "06",
    name: "3D-printed mechanisms & prototypes",
    type: "Rapid prototyping",
    summary: "A collection of practical mechanical builds, fixtures and enclosures developed through iterative CAD and 3D printing.",
    tags: ["Fusion 360", "Onshape", "FDM printing", "Prototyping"],
    accent: "mint",
    overview:
      "An ongoing collection of small mechanisms and functional prototypes, including mounts, housings, linkages and workshop fixtures.",
    contribution:
      "CAD modelling, design-for-printing, fit iteration and assembly troubleshooting.",
    details: [
      "Mechanical parts designed around real component dimensions.",
      "Iterative prototyping and fit checks using FDM printing.",
      "Assembly-aware CAD workflows for imported STEP components.",
    ],
    note: "Replace this collection with specific named builds as you document them.",
  },
];

export const experience = [
  {
    period: "Sep 2024 — Present",
    role: "Admin Council Member",
    org: "Yantra Robotics Society · IIT Madras BS",
    points: [
      "Support society-level planning and coordination.",
      "Conduct weekly sessions on drone making and CAD modelling.",
      "Served as Event Head for Robo Rumble Cloud Connect at Saavan Paradox.",
    ],
  },
  {
    period: "Research & project experience",
    role: "Interactive robotics systems",
    org: "HIVE Lab · IIT Kanpur",
    points: [
      "Contributed to interactive robotic systems spanning mechanical design, electronics integration, sensor interfacing and prototyping.",
      "Supported research students with practical prototyping and engineering implementation.",
    ],
  },
];

export const publications = [
  {
    title: "Robo Rumble: Cloud Connect — A Hybrid Robotics Event to Combat Isolation in Online Learning",
    venue: "CHI 2026 · Co-author",
    description: "Research on a hybrid robotics event and its role in online learning engagement and connectedness.",
    url: "",
  },
  {
    title: "When Assistive Technologies become Provocations…",
    venue: "CHI 2026",
    description: "Research contribution. Add the exact published title, author list and DOI from the final proceedings.",
    url: "",
  },
  {
    title: "Layika…",
    venue: "NIME 2026",
    description: "Wearable musical interface research. Add the exact published title and proceedings link.",
    url: "",
  },
  {
    title: "Tabla Glove…",
    venue: "India HCI 2025",
    description: "Wearable musical interaction project. Add the exact published title and proceedings link.",
    url: "",
  },
];

export const skillGroups = [
  { title: "Embedded & firmware", skills: ["C / C++", "MicroPython", "ESP32", "RP2040", "Arduino", "PlatformIO", "USB HID", "I²C", "PWM"] },
  { title: "Mechanical & prototyping", skills: ["Fusion 360", "Onshape", "3D printing", "Mechanism design", "Rapid prototyping", "Assembly design"] },
  { title: "Electronics", skills: ["PCB design", "KiCad", "Sensor interfacing", "Motor drivers", "Load-cell acquisition", "Debugging"] },
  { title: "Systems & tools", skills: ["Git / GitHub", "VS Code", "Linux", "MQTT", "WebRTC fundamentals", "Hardware–software integration"] },
];