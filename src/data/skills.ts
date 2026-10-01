import { Skill } from "./types";

// Only skills confirmed in the brief or evidenced by a project.
// Levels are provisional — Sanjyot to confirm/adjust in Batch 3.
export const skills: Skill[] = [
  // Hardware (brief: "comfortable with Arduino, ESP32, sensors, soldering")
  { name: "Arduino", category: "hardware", level: "comfortable" },
  { name: "ESP32 / ESP8266", category: "hardware", level: "comfortable" },
  { name: "Sensors & Actuators", category: "hardware", level: "comfortable" },
  { name: "Soldering", category: "hardware", level: "comfortable" },

  // Languages
  { name: "Python", category: "language", level: "comfortable" },

  // Software (evidenced by Plastic Detection + Football Injury)
  { name: "Machine Learning (Random Forest)", category: "software", level: "comfortable" },

  // Tools (brief: beginner with web tooling)
  { name: "Git", category: "tool", level: "learning" },
];
