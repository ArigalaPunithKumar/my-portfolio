/**
 * Visual poster palettes and narrative episode metadata mapped cleanly
 * onto the portfolio's editable /portfolio-data.json entries.
 */

export const VIEWER_PROFILES = [
  {
    id: "recruiter",
    label: "Recruiter",
    subtitle: "Fast-track highlights, impact & resume",
    color: "#E50914",
    accent: "#FF5E3A",
    bannerNote: "Curated for Hiring Teams — Production Impact, 8.8 CGPA & Ready-to-Ship Skills"
  },
  {
    id: "engineer",
    label: "Tech Lead",
    subtitle: "Architecture, algorithms & system design",
    color: "#F59E0B",
    accent: "#FBBF24",
    bannerNote: "Curated for Engineering Leads — Deep Learning Pipelines, Full-Stack LMS & DSA"
  },
  {
    id: "explorer",
    label: "Explorer",
    subtitle: "Full origin story & creative experience",
    color: "#10B981",
    accent: "#34D399",
    bannerNote: "Director's Cut — Every Season from Chittoor to Full-Stack Engineering"
  }
];

export const PROJECT_THEMES = {
  "Brain Tumor Detection": {
    posterKey: "brain-tumor",
    match: "99% Match",
    rating: "AI • 4K",
    runtime: "2 Episodes",
    palette: {
      primary: "#E50914",
      secondary: "#FF5E3A",
      highlight: "#FBBF24",
      surface: "linear-gradient(135deg, #2a080d 0%, #581219 45%, #16090b 100%)"
    },
    storyHook:
      "When milliseconds and millimeter precision matter in medical diagnostics, raw MRI scans alone aren't enough. This system transforms noisy radiological imagery into clear, localized tumor classifications.",
    episodes: [
      {
        ep: "E01",
        title: "Signal Through the Noise",
        duration: "Preprocessing & Segmentation",
        description:
          "Built multi-stage MRI enhancement and segmentation workflows to isolate suspicious cranial regions before neural inference."
      },
      {
        ep: "E02",
        title: "Neural Vision",
        duration: "CNN Classification",
        description:
          "Trained and tuned Convolutional Neural Network pipelines across TensorFlow and PyTorch to elevate classification reliability."
      }
    ]
  },
  "Campus Bridge": {
    posterKey: "campus-bridge",
    match: "98% Match",
    rating: "FULL STACK",
    runtime: "2 Episodes",
    palette: {
      primary: "#F59E0B",
      secondary: "#10B981",
      highlight: "#FDE047",
      surface: "linear-gradient(135deg, #1f1605 0%, #3d2807 45%, #0b1c15 100%)"
    },
    storyHook:
      "Academic learning breaks when coursework, attendance, and live coding live in disconnected tabs. Campus Bridge unites students, faculty, and administrators inside one responsive engineering studio.",
    episodes: [
      {
        ep: "E01",
        title: "Three Perspectives, One Roof",
        duration: "Role-Based Dashboards",
        description:
          "Architected tailored views for students, faculty, and admins covering assignments, attendance tracking, and performance analytics."
      },
      {
        ep: "E02",
        title: "Compile in Real Time",
        duration: "Live Coding Engine",
        description:
          "Integrated in-browser code execution workflows directly into academic programming modules backed by Node.js and MySQL."
      }
    ]
  }
};

export const SKILL_CARD_PALETTES = [
  {
    accent: "#E50914",
    glow: "rgba(229, 9, 20, 0.38)",
    gradient: "linear-gradient(145deg, #2b090c 0%, #16090b 100%)",
    tagline: "Core Syntax & Logic"
  },
  {
    accent: "#F59E0B",
    glow: "rgba(245, 158, 11, 0.36)",
    gradient: "linear-gradient(145deg, #291c05 0%, #151006 100%)",
    tagline: "Interactive Interfaces"
  },
  {
    accent: "#10B981",
    glow: "rgba(16, 185, 129, 0.36)",
    gradient: "linear-gradient(145deg, #06251b 0%, #091410 100%)",
    tagline: "Data & Craftsmanship"
  },
  {
    accent: "#F43F5E",
    glow: "rgba(244, 63, 94, 0.38)",
    gradient: "linear-gradient(145deg, #2d0914 0%, #15080d 100%)",
    tagline: "Velocity & Teamwork"
  }
];

export const CERT_BADGE_COLORS = [
  "#E50914",
  "#F59E0B",
  "#10B981",
  "#FF5E3A",
  "#F43F5E"
];

export const SEASON_THEMES = [
  {
    season: "Season 03",
    badge: "SERIES FINALE • COMPLETED",
    color: "#E50914",
    synopsis: "Deepened Computer Science fundamentals, full-stack web architecture, and AI research while graduating with an 8.8 CGPA."
  },
  {
    season: "Season 02",
    badge: "ACT II",
    color: "#F59E0B",
    synopsis: "Built analytical rigor in Mathematics, Physics, and Chemistry—laying the quantitative groundwork for algorithms and ML."
  },
  {
    season: "Season 01",
    badge: "PILOT EPISODE",
    color: "#10B981",
    synopsis: "Achieved a 98% academic milestone in Chittoor, sparking an enduring curiosity for problem-solving and computing."
  }
];
