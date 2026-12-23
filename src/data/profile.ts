/* Experience, achievements and leadership. Every line here is confirmed by
   Sanjyot or by a certificate; nothing is inferred. */

export interface Certificate {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Achievement {
  id: string;
  /** Short label shown in the margin, e.g. "Training". */
  kind: "Training" | "Award";
  title: string;
  org: string;
  when: string;
  detail: string;
  /** Project this belongs to, if any. */
  project?: { slug: string; label: string };
  certificate?: Certificate;
}

export const achievements: Achievement[] = [
  {
    id: "ciiar-ojt",
    kind: "Training",
    title: "On-Job Training: research project",
    org: "Centre for Interdisciplinary, Integrated and Applied Research (CIIAR), DES Pune University",
    when: "26 May – 26 June 2026",
    detail:
      "Completed one month of On-Job Training on the research project \u201cSmart Embedded System for Marine Plastic Waste Detection\u201d (SEACURE), supervised by Dr. Rahul Mungikar, Director of CIIAR, with Dr. Prajakta Khadilkar and Dr. Vaibhav Khatavkar.",
    project: { slug: "plastic-detection", label: "SEACURE" },
    certificate: {
      src: "/images/achievements/ciiar-ojt-certificate.jpg",
      alt: "Training Completion Certificate (On Job Training) from DES Pune University certifying that Sanjyot Deshpande completed the OJT programme at CIIAR from 26 May 2026 to 26 June 2026 on the research project Smart Embedded System for Marine Plastic Waste Detection, signed by Dr. Rahul Mungikar, Director, CIIAR. The PRN number is hidden.",
      width: 1240,
      height: 1757,
    },
  },
  {
    id: "sih-2026",
    kind: "Award",
    title: "Consolation prize (4th place), Smart India Hackathon 2026",
    org: "Internal round, DES Pune University",
    when: "7 September 2026",
    detail:
      "Placed fourth in the college-level round with Team MINEGUARDS for MineGuards, a low-cost early-warning system for coal-mine subsidence (problem statement SIH26025, Hardware category).",
    project: { slug: "mineguards", label: "MineGuards" },
    certificate: {
      src: "/images/achievements/sih-2026-certificate.jpg",
      alt: "Smart India Hackathon 2026 (Internal Round) Certificate of Achievement presented to Sanjyot Deshpande for securing the consolation position in the hackathon organised on 7 September 2026 at DES Pune University, signed by Dr. Shrida Kalamkar, SPOC, and Dr. Rajesh Ingle, Vice Chancellor.",
      width: 1240,
      height: 875,
    },
  },
];

export interface Role {
  role: string;
  org: string;
  when: string;
  detail?: string;
}

/** Leadership, most senior and current first. */
export const leadershipRoles: Role[] = [
  {
    role: "Founding President, Robo Club",
    org: "DES Pune University",
    when: "2025 – present",
    detail: "Leads the club and has organised and run many of its activities and workshops.",
  },
  {
    role: "Coordinator, Robo Race",
    org: "Navonmesh 2026, DES Pune University's flagship technical event",
    when: "2026",
  },
  {
    role: "Coordinator, Registration Team",
    org: "Navonmesh 2025, DES Pune University's flagship technical event",
    when: "2025",
  },
];

/** Kept for older imports: the headline role. */
export const leadership = {
  role: leadershipRoles[0].role,
  where: `${leadershipRoles[0].org} · ${leadershipRoles[0].when}`,
};
