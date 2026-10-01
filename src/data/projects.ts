import { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "plastic-detection",
    title: "Plastic Detection — Sensor Fusion",
    tagline:
      "Multi-sensor system combining IR, ultrasonic, and color data with a Random Forest classifier to identify plastic waste.",
    category: "hybrid",
    status: "complete",
    priority: 1,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["arduino", "random-forest", "sensors", "python", "sensor-fusion"],
    hardware: {
      board: "Arduino Mega 2560",
      sensors: ["TCRT5000 (IR reflective) ×4", "HC-SR04 (ultrasonic)", "TCS34725 (color)"],
      communication: "Serial",
    },
    software: {
      language: "Python",
      mlModel: "Random Forest",
    },
    links: [],
    sections: [
      {
        id: "problem",
        title: "Problem",
        content: "[PLACEHOLDER — NEED USER INPUT: what problem does this solve?]",
      },
      {
        id: "architecture",
        title: "Architecture",
        content: "[PLACEHOLDER — NEED USER INPUT: system overview]",
      },
      {
        id: "hardware",
        title: "Hardware",
        content: "[PLACEHOLDER — NEED USER INPUT: component details, wiring]",
      },
      {
        id: "data",
        title: "Data Collection",
        content: "[PLACEHOLDER — NEED USER INPUT: how was training data gathered?]",
      },
      {
        id: "ml",
        title: "ML Model",
        content: "[PLACEHOLDER — NEED USER INPUT: model details, accuracy]",
      },
      {
        id: "build",
        title: "Build",
        content: "[PLACEHOLDER — NEED USER INPUT: build photos, assembly]",
      },
      {
        id: "code",
        title: "Code",
        content: "[PLACEHOLDER — NEED USER INPUT: key code snippets]",
      },
      {
        id: "debug",
        title: "Debug Log",
        content: "[PLACEHOLDER — NEED USER INPUT: what went wrong?]",
      },
    ],
    debugLog: [],
    connections: ["line-follower", "hardware-playground"],
  },
  {
    slug: "rc-car",
    title: "Remote Controlled Car",
    tagline:
      "Four-motor remote-controlled car driven by an ESP board and an L298N motor driver.",
    category: "hardware",
    status: "complete",
    priority: 2,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["esp32/esp8266", "l298n", "bo-motors"],
    hardware: {
      board: "[PLACEHOLDER — NEED USER INPUT: ESP32 or ESP8266?]",
      sensors: [],
      actuators: ["L298N motor driver", "BO motors ×4"],
      communication: "[PLACEHOLDER — NEED USER INPUT: WiFi app, Bluetooth, web page?]",
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT]",
      },
    ],
    debugLog: [],
    connections: ["hardware-playground"],
  },
  {
    slug: "football-injury",
    title: "Football Player Injury Early Warning",
    tagline:
      "Python ML system that flags early warning signs of injury risk in football players.",
    category: "software",
    status: "complete",
    priority: 3,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["python", "machine-learning", "sports-analytics"],
    software: {
      language: "Python",
      mlModel: "[PLACEHOLDER — NEED USER INPUT]",
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT]",
      },
    ],
    connections: [],
  },
  {
    slug: "student-os",
    title: "Student OS AI",
    tagline:
      "All-in-one student assistant with notes storage, attendance tracking, and Google API-powered AI insights.",
    category: "software",
    status: "complete",
    priority: 4,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["[PLACEHOLDER — NEED USER INPUT on tech stack]"],
    software: {
      language: "[PLACEHOLDER — NEED USER INPUT]",
      features: [
        "Notes storage",
        "Attendance marking & tracking",
        "Google API AI insights on attendance",
        "Google API AI insights on notes",
        "Student utility features",
      ],
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT]",
      },
    ],
    connections: ["attendance-manager"],
  },
  {
    slug: "attendance-manager",
    title: "Attendance Manager",
    tagline:
      "Web app students can keep on their phone to mark and track class attendance.",
    category: "software",
    status: "complete",
    priority: 5,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["[PLACEHOLDER — NEED USER INPUT on tech stack]"],
    software: {
      language: "[PLACEHOLDER — NEED USER INPUT]",
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT]",
      },
    ],
    connections: ["student-os"],
  },
  {
    slug: "line-follower",
    title: "Line Follower Robot",
    tagline: "Autonomous robot that tracks and follows a line path.",
    category: "hardware",
    status: "complete",
    priority: 6,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["robotics"],
    hardware: {
      board: "[PLACEHOLDER — NEED USER INPUT]",
      sensors: [],
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT]",
      },
    ],
    connections: ["plastic-detection", "hardware-playground"],
  },
  {
    slug: "hardware-playground",
    title: "Hardware Playground",
    tagline: "Collection of small sensor experiments and hardware explorations.",
    category: "hardware",
    status: "in-progress",
    priority: 7,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["arduino", "sensors", "experiments"],
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content: "[PLACEHOLDER — NEED USER INPUT: list of experiments]",
      },
    ],
    connections: ["plastic-detection", "rc-car", "line-follower"],
  },
];
