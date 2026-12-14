import type { Category } from './site'

/** Each project: category decides its colour and filter (ai, hardware, web, chain). */
export const projects: {
  year: number
  category: Category
  title: string
  description: string
  technologies: string[]
  icon: string
}[] = [
  {
    year: 2018,
    category: "hardware",
    title: "Animatronic Characters",
    description: "Developed firmware and 3D models to manage the movement of parts in public-facing animatronic characters.",
    technologies: ["Arduino", "CAD"],
    icon: "🤖"
  },
  {
    year: 2019,
    category: "hardware",
    title: "Kiosk for Instant Photos",
    description: "Created firmware for a kiosk capable of taking instant or local images for real-time printing.",
    technologies: ["Raspberry", "Python"],
    icon: "📸"
  },
  {
    year: 2019,
    category: "hardware",
    title: "Surveillance Camera",
    description: "Built a graphical interface for webcam management and computer vision to identify people, with notifications and historical logs. Camera positioning enabled by two moving axes.",
    technologies: ["Raspberry", "Python", "HTML"],
    icon: "🎥"
  },
  {
    year: 2020,
    category: "hardware",
    title: "Input Counter Display",
    description: "Designed a device with sensors to count people entering a location and log their movements, integrated with a backend for operator management.",
    technologies: ["Raspberry", "Python", "JavaScript"],
    icon: "📊"
  },
  {
    year: 2020,
    category: "hardware",
    title: "Prototype Realization",
    description: "Developed 3D models for an IoT communication device, created a proof of concept (POC) and minimum viable product (MVP) using rapid prototyping technology and Android app development.",
    technologies: ["CAD", "Linux"],
    icon: "📐"
  },
  {
    year: 2020,
    category: "hardware",
    title: "Interactive Kiosk",
    description: "Developed firmware for a Raspberry-powered interactive kiosk with a customizable website and remotely modifiable multimedia resources.",
    technologies: ["JavaScript", "Python", "Raspberry"],
    icon: "🖥️"
  },
  {
    year: 2021,
    category: "web",
    title: "Website Development",
    description: "Created and managed a website to organize and display data connected to the public Wikipedia database.",
    technologies: ["JavaScript", "Angular"],
    icon: "🌐"
  },
  {
    year: 2021,
    category: "hardware",
    title: "Cocktail Making Machine",
    description: "Developed firmware for a Raspberry-based cocktail-making machine, including a remote management UI for mixing and creating cocktails.",
    technologies: ["Python", "JavaScript", "Raspberry"],
    icon: "🍹"
  },
  {
    year: 2021,
    category: "web",
    title: "Sport Statistics and Data Aggregation",
    description: "Created APIs, backends, and scripts for startups in the sports sector to aggregate and analyze data dynamically, with report generation.",
    technologies: ["Python", "Numpy", "Pandas", "Flask"],
    icon: "📈"
  },
  {
    year: 2021,
    category: "chain",
    title: "Blockchain IoT Platform",
    description: "Led a team to develop a platform for managing IoT sensors integrated with blockchain, rewarding users with tokens.",
    technologies: ["JavaScript", "Vue.js", "Firebase", "SQL"],
    icon: "🔗"
  },
  {
    year: 2022,
    category: "hardware",
    title: "Visits Management Program",
    description: "Collaborated on a project to manage medical examinations, developing firmware for a proprietary device used in the process.",
    technologies: ["JavaScript", "Electron", "Python", "Raspberry"],
    icon: "🏥"
  },
  {
    year: 2022,
    category: "chain",
    title: "DAPP Solana Project",
    description: "Developed a web app with smart contract integration on the Solana blockchain for a startup, achieving recognition at the Solana HackerHouse Hackathon.",
    technologies: ["Rust", "TypeScript", "JavaScript"],
    icon: "🚀"
  },
  {
    year: 2022,
    category: "hardware",
    title: "Sensor Management Platform",
    description: "Built a web page for remote IoT device management with a secure API layer, physical touch display control, and remote WebSocket management.",
    technologies: ["Raspberry Pi", "JavaScript", "Vue.js", "Python"],
    icon: "📡"
  },
  {
    year: 2022,
    category: "hardware",
    title: "3D Audio Player Device",
    description: "Developed firmware and a device to reproduce audio in 3D space, with a management dashboard for audio uploads.",
    technologies: ["Raspberry Pi", "JavaScript", "Vue.js", "Python", "CAD"],
    icon: "🎧"
  },
  {
    year: 2023,
    category: "web",
    title: "Metaverse Events Platform",
    description: "Developed a no-code web scraper to aggregate metaverse events and news into an event platform.",
    technologies: ["Node.js", "JavaScript", "Bubble"],
    icon: "🌌"
  },
  {
    year: 2023,
    category: "hardware",
    title: "IoT Smart Air Quality Sensor",
    description: "Developed firmware and hardware for a LoRaWAN blockchain device to monitor air quality and GPS coordinates.",
    technologies: ["Node.js", "JavaScript", "C++", "CAD"],
    icon: "🌬️"
  },
  {
    year: 2023,
    category: "web",
    title: "Healthcare Patient Internal Operations",
    description: "Developed a Vue.js form with a back-office system to enable hospitals to place orders from suppliers.",
    technologies: ["Node.js", "JavaScript", "Vue.js"],
    icon: "🏥"
  },
  {
    year: 2024,
    category: "ai",
    title: "AI Device for Financial Suggestions",
    description: "Created an AI voice assistant for advanced financial analysis of companies and executing simple actions.",
    technologies: ["Raspberry Pi", "JavaScript", "Vue.js", "Python", "CAD"],
    icon: "💰"
  },
  {
    year: 2024,
    category: "web",
    title: "Digital Signage Program",
    description: "Developed a cross-platform application for digital signage supporting multiple certification protocols.",
    technologies: ["Electron", "JavaScript", "Angular.js"],
    icon: "🖼️"
  },
  {
    year: 2024,
    category: "ai",
    title: "AI Note-Taking Application",
    description: "Created an AI application for transcribing and summarizing voice notes.",
    technologies: ["ReactNative", "JavaScript", "Node.js"],
    icon: "📝"
  },
  {
    year: 2025,
    category: "ai",
    title: "SaaS AI Chatbot",
    description: "Developed a SaaS platform for managing AI chatbot based on RAG",
    technologies: ["Node.js", "JavaScript", "Angular.js", "Python"],
    icon: "🤖"
  },
  {
    year: 2025,
    category: "web",
    title: "CAD File Generation Automation",
    description: "Built a Node.js automation pipeline for a manufacturing company to programmatically generate CAD files from product parameters, reducing manual design time and standardising output across production lines.",
    technologies: ["Node.js", "TypeScript", "CAD", "REST APIs"],
    icon: "⚙️"
  },
  {
    year: 2025,
    category: "ai",
    title: "AI Company Analysis Platform",
    description: "Developed a full-stack platform for a technology hub to run AI-driven analysis on incubated companies. Built a Node.js backend and React frontend with database integrations, automated data ingestion, and report generation for investors and programme managers.",
    technologies: ["Node.js", "React", "TypeScript", "Python", "SQL", "AI/LLM"],
    icon: "🏢"
  },
  {
    year: 2026,
    category: "web",
    title: "AWS API Infrastructure & Backend",
    description: "Managing cloud infrastructure and developing backend services on AWS for a startup, including API gateway configuration, serverless functions, CI/CD pipelines, and scalable microservice architecture.",
    technologies: ["AWS", "Node.js", "TypeScript", "Lambda", "API Gateway", "CI/CD"],
    icon: "☁️"
  }
]

