/**
 * Visual poster palettes and narrative episode metadata mapped cleanly
 * onto the portfolio's latest portfolio-data.json entries.
 */

export const VIEWER_PROFILES = [
  {
    id: "recruiter",
    label: "Recruiter",
    subtitle: "Fast-track highlights, impact & resume",
    color: "#E50914",
    accent: "#FF5E3A",
    bannerNote: "Curated for Hiring Teams — 8.9 CGPA, 4 Shipped Productions & Ready-to-Deploy Skills"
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
    bannerNote: "Director's Cut — Every Season from Chittoor to Bengaluru Software Engineering"
  }
];

export const PROJECT_THEMES = {
  "Campus Bridge LMS": {
    posterKey: "campus-bridge",
    match: "99% Match",
    rating: "FULL STACK",
    runtime: "2 Episodes",
    palette: {
      primary: "#F59E0B",
      secondary: "#10B981",
      highlight: "#FDE047",
      surface: "linear-gradient(135deg, #1f1605 0%, #3d2807 45%, #0b1c15 100%)"
    },
    storyHook:
      "Academic learning breaks when coursework, attendance, and resources live in disconnected tabs. Campus Bridge LMS unites students, faculty, and administrators inside one maintainable full-stack workflow.",
    episodes: [
      {
        ep: "E01",
        title: "Three Perspectives, One Roof",
        duration: "Role-Based Access",
        description:
          "Designed around clean role separation for students, faculty, and administrators across academic workflows."
      },
      {
        ep: "E02",
        title: "Built to Scale",
        duration: "React + Node + MySQL",
        description:
          "Organized course resources and maintainable full-stack services deployed live on Vercel."
      }
    ]
  },
  "Brain Tumor Classification": {
    posterKey: "brain-tumor",
    match: "98% Match",
    rating: "AI • 4K",
    runtime: "2 Episodes",
    palette: {
      primary: "#E50914",
      secondary: "#FF5E3A",
      highlight: "#FBBF24",
      surface: "linear-gradient(135deg, #2a080d 0%, #581219 45%, #16090b 100%)"
    },
    storyHook:
      "When millimeter precision matters in medical diagnostics, raw MRI scans need structured enhancement and rigorous model evaluation. This research pipeline transforms radiological imagery into reliable classifications.",
    episodes: [
      {
        ep: "E01",
        title: "Signal Through the Noise",
        duration: "MRI Preprocessing",
        description:
          "Built a documented image-enhancement and preprocessing workflow to prepare brain MRI scans for neural analysis."
      },
      {
        ep: "E02",
        title: "Precision Under Scrutiny",
        duration: "Evaluation Matrix",
        description:
          "Evaluated deep learning classification models across accuracy, precision, recall, and F1-score metrics."
      }
    ]
  },
  "Online Food Delivery": {
    posterKey: "food-delivery",
    match: "97% Match",
    rating: "WEB APP",
    runtime: "2 Episodes",
    palette: {
      primary: "#FF5E3A",
      secondary: "#FBBF24",
      highlight: "#F43F5E",
      surface: "linear-gradient(135deg, #2a1008 0%, #4a1c0c 45%, #190d0a 100%)"
    },
    storyHook:
      "Ordering food online demands instant visual clarity and reliable backend order state. This application separates responsive storefront browsing from structured Node.js and MySQL services.",
    episodes: [
      {
        ep: "E01",
        title: "Menu in Motion",
        duration: "Frontend Experience",
        description:
          "Crafted clear browsing flows for discovering dishes, managing carts, and placing orders smoothly."
      },
      {
        ep: "E02",
        title: "Service Separation",
        duration: "Node.js + MySQL",
        description:
          "Decoupled frontend UI from backend services with deployment and long-term maintainability in mind."
      }
    ]
  },
  "Travel Application": {
    posterKey: "travel-app",
    match: "96% Match",
    rating: "FRONTEND",
    runtime: "2 Episodes",
    palette: {
      primary: "#10B981",
      secondary: "#F43F5E",
      highlight: "#FBBF24",
      surface: "linear-gradient(135deg, #062118 0%, #10382a 45%, #1a0c14 100%)"
    },
    storyHook:
      "Great travel tools feel effortless before the trip even begins. This web experience brings destination discovery and trip organization together inside a responsive, intuitive interface.",
    episodes: [
      {
        ep: "E01",
        title: "Mapped for Discovery",
        duration: "Clear Navigation",
        description:
          "Structured destination browsing and travel-planning details with clean visual hierarchy."
      },
      {
        ep: "E02",
        title: "Responsive Horizons",
        duration: "Deployed on Vercel",
        description:
          "Engineered fluid CSS layouts and JavaScript interactivity tailored across desktop and mobile viewports."
      }
    ]
  }
};

export const SKILL_CARD_PALETTES = [
  {
    accent: "#FF3B5C",
    glow: "rgba(255, 59, 92, 0.44)",
    gradient: "linear-gradient(145deg, #4b1224 0%, #2a0d1c 100%)",
    tagline: "Core Syntax & Logic"
  },
  {
    accent: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.42)",
    gradient: "linear-gradient(145deg, #4d3209 0%, #2c190c 100%)",
    tagline: "Interactive Interfaces"
  },
  {
    accent: "#10B981",
    glow: "rgba(16, 185, 129, 0.42)",
    gradient: "linear-gradient(145deg, #0b3f2e 0%, #0f2523 100%)",
    tagline: "Data & APIs"
  },
  {
    accent: "#E879F9",
    glow: "rgba(232, 121, 249, 0.44)",
    gradient: "linear-gradient(145deg, #43144d 0%, #241033 100%)",
    tagline: "Engineering Foundations"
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
    badge: "SERIES FINALE • GRADUATE",
    color: "#E50914",
    synopsis: "Deepened Computer Science fundamentals, full-stack web architecture, and AI research while graduating with an 8.9 CGPA."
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
    synopsis: "Achieved a 98% academic milestone, sparking an enduring curiosity for problem-solving and software engineering."
  }
];
