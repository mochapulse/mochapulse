export const personalInfo = {
  name: "mochapulse",
  title: "SDR & Agent-Driven Systems Builder",
  location: "Manizales, Colombia",
  email: "mochapulse@gmail.com",
  phone: "+57 3106801331",
  linkedin: "https://linkedin.com/in/david-ramirez-betancourth-b5ba80279",
  github: "https://github.com/mochapulse",
  githubEdu: "https://github.com/dramirezbe",
  siteEdu: "https://dramirezbe.github.io/dramirezbe/",
  summary:
    "Personal engineering account focused on Software Defined Radio and Agent-Driven development: AI agents working inside verified, gated workflows rather than raw LLM prompting. I also build self-hosted infrastructure, ESP32 and SDR sensor nodes, local AI tools like meeting transcription, and cross-platform desktop apps with signed installers, end to end from bare metal to dashboard.",
};

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export const education: Education[] = [
  {
    degree: "MSc Student in Industrial Automation",
    institution: "National University of Colombia",
    period: "Jan 2026 - Present",
    details: [
      "Research Areas: Software Defined Radio (SDR) and Machine Learning applied to RF, Agent-Driven development methodologies, Computational Structures, and Optimization",
    ],
  },
  {
    degree: "BS in Electronic Engineering",
    institution: "National University of Colombia",
    period: "Jul 2022 - Jun 2026",
    details: [
      "Cumulative GPA: 4.2/5.0",
      "Focus Areas: Digital Signal Processing (DSP), Software Defined Radio (SDR), Hardware Design, and IoT Systems",
    ],
  },
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    role: "Researcher and Developer",
    company: "GCPDS Research Group",
    location: "Manizales, Colombia",
    period: "Oct 2024 - Present",
    highlights: [
      "C/Python firmware development for an IoT spectral monitoring sensor based on HackRF SDR on Raspberry Pi 5, with hybrid architecture (C for real-time IQ acquisition, Python for orchestration), autonomous PPM calibration, and WebRTC streaming",
      "Backend platform implementation with REST API (FastAPI), TimescaleDB time-series database, and real-time spectral visualization dashboard",
      "Mobile application development for deployment and validation of Image Segmentation models",
    ],
  },
  {
    role: "Undergraduate Fellow",
    company: "National University of Colombia",
    location: "Manizales, Colombia",
    period: "2025-1S and 2026-1S",
    highlights: [
      "Academic teaching assistant for Signals and Systems and Machine Learning Theory, advising 60+ students",
      "Design and instruction of hands-on Python workshops for signal analysis and processing, integrating NumPy, SciPy, and Matplotlib",
    ],
  },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["C99", "C++", "Rust", "Python", "JavaScript", "TypeScript", "Verilog", "SQL"],
  },
  {
    category: "Frameworks & Platforms",
    items: [
      "FastAPI",
      "Flask",
      "Django",
      "Express",
      "React",
      "Vite",
      "Tauri",
      "Node.js",
      "GNU Radio",
      "SoapySDR",
      "HackRF",
      "FPGAs (Gowin EDA)",
    ],
  },
  {
    category: "Infrastructure & Tools",
    items: [
      "Linux",
      "Docker",
      "nginx",
      "CMake",
      "ZMQ",
      "WebRTC",
      "PostgreSQL/TimescaleDB",
      "Git",
      "Raspberry Pi",
      "GPS/LTE",
    ],
  },
  {
    category: "Agent-Driven Development",
    items: ["Agent harnesses", "V-SIL / SDD / TDD", "MCP", "HIL / SIL", "Local LLMs (llama.cpp)", "Whisper"],
  },
];

export const languages = [
  { language: "Spanish", level: "Native" },
  { language: "English", level: "Intermediate (B1)" },
];
