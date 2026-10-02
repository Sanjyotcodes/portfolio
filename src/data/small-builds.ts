import type { SmallBuild } from "./types";

// Smaller builds: worth a line, not a full page.
export const smallBuilds: SmallBuild[] = [
  {
    title: "Autonomous obstacle-avoiding robot",
    detail: "Detects obstacles ahead and steers around them on its own.",
    domain: "Robotics",
    kind: "hardware",
  },
  {
    title: "Fire detection system",
    detail: "Detects the presence of fire.",
    domain: "Safety Sensing",
    kind: "hardware",
  },
  {
    title: "Acoustic noise-level alarm",
    detail: "A microphone tracks loudness; past a set limit, a buzzer warns that noise has reached a harmful level.",
    domain: "Embedded Systems",
    kind: "hardware",
  },
  {
    title: "ESP32 / ESP8266 prototypes",
    detail: "Smaller builds on Wi-Fi-capable ESP microcontrollers.",
    domain: "Embedded Systems",
    kind: "hardware",
  },
  {
    title: "Attendance Console",
    detail:
      "Installable phone web app for tracking semester attendance: works out how many classes can still be missed, with per-subject analytics and recovery planning.",
    domain: "Mobile Web App",
    kind: "software",
    url: "https://sanjyot-attendence.netlify.app",
  },
];
