import type { SmallBuild } from "./types";

// Smaller builds: worth a line, not a full page.
export const smallBuilds: SmallBuild[] = [
  {
    title: "Obstacle-avoiding robot",
    detail: "A small robot that detects obstacles ahead and steers around them.",
    kind: "hardware",
  },
  {
    title: "Fire detection",
    detail: "Detects the presence of fire.",
    kind: "hardware",
  },
  {
    title: "Sound-level alarm",
    detail: "A microphone measures how loud it is; past a set limit, a buzzer warns that the noise is at a harmful level.",
    kind: "hardware",
  },
  {
    title: "ESP experiments",
    detail: "A handful of smaller experiments with ESP boards.",
    kind: "hardware",
  },
  {
    title: "Attendance Manager",
    detail: "A web app students keep on their phone to mark and track class attendance.",
    kind: "software",
  },
];
