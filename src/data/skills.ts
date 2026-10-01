import { Skill } from "./types";

// Only skills Sanjyot stated or used in a project shown on this site.
// Levels are provisional until he confirms them.
export const skills: Skill[] = [
  // Hardware (stated)
  { name: "Arduino", category: "hardware", level: "comfortable" },
  { name: "ESP32 / ESP8266", category: "hardware", level: "comfortable" },
  { name: "Sensors & Actuators", category: "hardware", level: "comfortable" },
  { name: "Soldering", category: "hardware", level: "comfortable" },

  // Languages (used in projects)
  { name: "Python", category: "language", level: "comfortable" },
  { name: "C++ (Arduino)", category: "language", level: "comfortable" },
  { name: "TypeScript", category: "language", level: "comfortable" },

  // Software & ML (used in projects)
  { name: "scikit-learn (Random Forest, Gradient Boosting)", category: "software", level: "comfortable" },
  { name: "Streamlit", category: "software", level: "comfortable" },
  { name: "Next.js + React", category: "software", level: "comfortable" },
  { name: "Express", category: "software", level: "comfortable" },
  { name: "PostgreSQL", category: "software", level: "comfortable" },
  { name: "Google Gemini API", category: "software", level: "comfortable" },

  // Tools (stated: still learning)
  { name: "Git", category: "tool", level: "learning" },
];
