import { Skill } from "./types";

// Only skills Sanjyot stated or used in a project shown on this site.
// Levels are provisional until he confirms them.
export const skills: Skill[] = [
  // Hardware (stated)
  { name: "Arduino", category: "hardware", level: "comfortable" },
  { name: "ESP32 / ESP8266", category: "hardware", level: "comfortable" },
  { name: "Sensors & Actuators", category: "hardware", level: "comfortable" },
  { name: "Soldering", category: "hardware", level: "comfortable" },
  { name: "VLSI design", category: "hardware", level: "learning" },

  // Languages (used in projects)
  { name: "Python", category: "language", level: "comfortable" },
  { name: "C++ (Arduino)", category: "language", level: "comfortable" },
  { name: "SQL (MySQL)", category: "language", level: "comfortable" },
  { name: "JavaScript / TypeScript", category: "language", level: "learning" },

  // Software & ML (used in projects)
  { name: "scikit-learn (Random Forest, Gradient Boosting)", category: "software", level: "comfortable" },
  { name: "XGBoost, SHAP, model calibration", category: "software", level: "learning" },
  { name: "Flask", category: "software", level: "comfortable" },
  { name: "FastAPI + React", category: "software", level: "learning" },
  { name: "GSAP", category: "software", level: "learning" },
  { name: "Streamlit", category: "software", level: "comfortable" },
  { name: "Google Gemini API", category: "software", level: "comfortable" },

  // Tools (stated: still learning)
  { name: "Git", category: "tool", level: "learning" },
];
