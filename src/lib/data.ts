export const personal = {
  name:     "Amina Liaqat",
  title:    "AI & Software Developer",
  tagline:  "Backend Development, Software Engineering and AI-Powered Applications",
  bio:      "I am a Computer Science undergraduate at Lahore College for Women University, focused on Artificial Intelligence, Backend Development, and Software Engineering. I build practical software applications and explore AI-powered solutions through independent development, academic projects, and hackathon participation.",
  bio2:     "I work mainly with Python, FastAPI, Flask, JavaScript, and React, and I am continuing to learn machine learning fundamentals, UI/UX design, and Unreal Engine 5.",
  email:    "aminaliaqatalibhatti@gmail.com",
  phone:    "+92 325 4414607",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/amina-liaqat-6549473a2",
  github:   "https://github.com/aminaliaqatalibhatti-del",
  twitter:  "",
  resume:   "/resume.pdf",
  avatar:   "/avatar.jpg",
};

/* ─── Hero stats ────────────────────────────── */
export const stats = [
  { value: "8", label: "Projects"     },
  { value: "3", label: "Hackathons"   },
  { value: "9", label: "Certificates" },
];

/* ─── Experience ────────────────────────────── */
export interface ExperienceItem {
  role:        string;
  company:     string;
  type:        string;
  period:      string;
  location:    string;
  description: string;
  highlights:  string[];
  tech:        string[];
  color:       string;
  icon:        string;
  accentColor: string;
  category:    string;
  github?:     string;
  live?:       string;
}

export const experience: ExperienceItem[] = [
  {
    role:        "Independent Backend Software Developer",
    company:     "Self-employed",
    type:        "Independent",
    period:      "2024 – Present",
    location:    "Remote",
    description:
      "Developing and maintaining independent software projects through GitHub, with a focus on backend development, Python, REST APIs, database integration, and application architecture. Building practical applications independently while continuously improving software engineering and problem-solving skills.",
    highlights: [],
    tech:        ["Python", "FastAPI", "Flask", "SQL", "PostgreSQL", "Supabase", "REST APIs", "Git", "GitHub"],
    color:       "blue",
    icon:        "💻",
    accentColor: "#3B82F6",
    category:    "Software Development",
  },
  {
    role:        "Team Lead & Developer — ReliefLink",
    company:     "Alibaba Cloud AI Hackathon Pakistan 2026",
    type:        "Hackathon",
    period:      "2026",
    location:    "Lahore, Pakistan",
    description:
      "Led the development team in building ReliefLink, an AI-powered disaster-response platform. Contributed to project planning, backend development, system integration, and coordination of team activities. The platform brings SOS requests, volunteers, hospitals, shelters, and disaster-risk information together through a unified mapping interface.",
    highlights: [],
    tech:        ["Python", "FastAPI", "JavaScript", "Supabase", "PostgreSQL", "Leaflet"],
    color:       "green",
    icon:        "🆘",
    accentColor: "#7CA89A",
    category:    "Leadership",
    github:      "https://github.com/aminaliaqatalibhatti-del/relieflink",
    live:        "https://relieflink-neon.vercel.app",
  },
  {
    role:        "Team Leader — Google Anti Gravity Hackathon (AISECO)",
    company:     "Google for Developers / AI Seekho 2026",
    type:        "Hackathon",
    period:      "2026",
    location:    "Pakistan",
    description:
      "Led a team in developing PANIR AI, a healthcare management and patient-care coordination platform. Coordinated team responsibilities, contributed to project development, and guided the team from ideation to final submission within the hackathon timeline.",
    highlights: [],
    tech:        ["React", "React Native", "Node.js", "Python"],
    color:       "cyan",
    icon:        "🚀",
    accentColor: "#06B6D4",
    category:    "Leadership",
  },
];

/* ─── Education ─────────────────────────────── */
export const education = [
  {
    degree:    "BS Computer Science (In Progress)",
    school:    "Lahore College for Women University",
    period:    "2026 – 2029",
    location:  "Lahore, Pakistan",
    gpa:       "3.26 / 4.0",
    highlights: [
      "Programming Fundamentals — Grade A+",
      "Data Structures & Algorithms — currently enrolled",
      "Computer Networks — currently enrolled",
      "Active participant in campus AI and tech initiatives",
    ],
    icon: "🎓",
  },
  {
    degree:    "Intermediate in Computer Science (ICS)",
    school:    "Govt. Graduate College for Women, Model Town",
    period:    "2024 – 2025",
    location:  "Lahore, Pakistan",
    gpa:       "A+",
    highlights: [
      "Completed Intermediate in Computer Science with Grade A+",
      "Completed SDLC project demonstrating full software development lifecycle understanding",
    ],
    icon: "🏛️",
  },
  {
    degree:    "Matriculation — Computer Science",
    school:    "Secondary School, Lahore",
    period:    "2022 – 2023",
    location:  "Lahore, Pakistan",
    gpa:       "A+",
    highlights: [
      "Grade A+ — strong foundation in computer science and mathematics",
    ],
    icon: "📚",
  },
];

/* ─── Skills ────────────────────────────────── */
export const skills = {
  "Programming Languages": [
    "Python", "C++", "JavaScript", "TypeScript", "SQL",
  ],
  "Backend Development": [
    "FastAPI", "Flask", "Node.js", "REST APIs",
  ],
  "Frontend & Mobile Development": [
    "React", "Next.js", "React Native", "HTML", "CSS", "Tailwind CSS",
  ],
  "AI & Machine Learning": [
    "Machine Learning Fundamentals", "Logistic Regression", "Generative AI",
    "LLM Integration", "Prompt Engineering", "NLP",
  ],
  "Databases": [
    "PostgreSQL", "Supabase",
  ],
  "Tools & Platforms": [
    "Git", "GitHub", "Vercel", "Jupyter Notebook", "Google Colab", "VS Code", "Linux",
  ],
  "Additional Technical Exposure": [
    "Unreal Engine 5", "Three.js",
  ],
};

/* ─── Projects ──────────────────────────────── */
export const projects = [
  {
    id:          "relieflink",
    title:       "ReliefLink",
    subtitle:    "AI-Powered Disaster Emergency Response Platform",
    description:
      "A disaster-response platform that brings help requests, volunteers, shelters, hospitals, and live alerts together for faster coordination during emergencies.",
    longDescription:
      "Built as Team Lead & Developer for the Alibaba Cloud × Alkhidmat Foundation × Cognix Pakistan AI Hackathon. Includes citizen and volunteer dashboards, an admin command centre with a live map, GPS help requests, volunteer task management, and disaster alerts.",
    tech:        ["JavaScript", "Vercel Functions", "Supabase/PostgreSQL", "Leaflet", "OpenStreetMap", "OSRM"],
    metrics:     ["Live response coordination", "Volunteer task management", "Disaster map and alerts"],
    github:      "https://github.com/aminaliaqatalibhatti-del/relieflink",
    live:        "https://relieflink-neon.vercel.app",
    caseStudy:   "",
    accent:      "#7CA89A",
    category:    "AI Applications",
    featured:    true,
    status:      "Live",
    gradient:    "from-emerald-600/20 via-emerald-500/5 to-transparent",
    image:       "/projects/relieflink.png",
    icon:        "🆘",
  },
  {
    id:          "panir-ai",
    title:       "PANIR AI",
    subtitle:    "AI-Powered Patient Health Records & Care Coordination Platform",
    description:
      "A healthcare management and patient-care coordination platform with Patient, Doctor, and Administrator dashboards. Built and submitted at the Google Anti Gravity Hackathon (AISECO) 2026.",
    longDescription:
      "Built by a team I led at the Google Anti Gravity Hackathon (AISECO) 2026, from ideation to final submission. The platform covers patient records, appointment scheduling, medication tracking, and AI-assisted care coordination across Patient, Doctor, and Administrator dashboards.",
    tech:        ["React", "React Native", "Node.js", "Python"],
    metrics:     ["3 role-based dashboards", "End-to-end within hackathon", "Cross-platform mobile + web"],
    github:      "",
    live:        "",
    caseStudy:   "",
    accent:      "#06B6D4",
    category:    "AI Applications",
    featured:    true,
    status:      "Hackathon",
    gradient:    "from-cyan-600/20 via-cyan-500/5 to-transparent",
    image:       "/projects/panir-ai.png",
    icon:        "🏥",
  },
  {
    id:          "trippilot-ai",
    title:       "TripPilot AI",
    subtitle:    "All-in-One AI Travel Planning Platform",
    description:
      "A unified, AI-driven travel platform that consolidates itinerary generation, budget intelligence, weather forecasting, accommodation recommendations, and Google Maps route planning into one seamless experience. Independently designed, built, and deployed to production.",
    longDescription:
      "AI recommendation engine scores destinations across 5 dimensions (interests, budget, travel style, season, group size) with a 350ms debounce for real-time personalisation. Covers 50+ curated destinations across 6 travel categories. Features conversational AI advisor, live budget dashboard, and session-based authentication.",
    tech:        ["Python", "Flask", "JavaScript (ES6+)", "HTML/CSS", "Google Maps API", "Weather API", "REST APIs"],
    metrics:     ["50+ destinations", "5-dimension AI scoring", "Live on PythonAnywhere"],
    github:      "https://github.com/aminaliaqatalibhatti-del/.kiro",
    live:        "https://csaminaliaqat.pythonanywhere.com/",
    caseStudy:   "",
    accent:      "#3B82F6",
    category:    "AI Applications",
    featured:    true,
    status:      "Live",
    gradient:    "from-blue-600/20 via-blue-500/5 to-transparent",
    image:       "/projects/trippilot.png",
    icon:        "✈️",
  },
  {
    id:          "emotion-music",
    title:       "Emotion-Based Music Recommender",
    subtitle:    "Mood-Aware Song Recommendation Web App",
    description:
      "A mood-based web app where the user picks their current mood (6 emotion classes) and instantly gets song recommendations across Bollywood, Hollywood, and Lollywood genres — with YouTube playback integration, mood history tracking, and browser-side data persistence.",
    longDescription:
      "Built entirely in Vanilla JS, HTML5, and CSS3 — no backend required. Uses LocalStorage API for offline mood history. Integrates with YouTube for direct song playback. Responsive, accessibility-first design with full keyboard navigation and ARIA support. Deployed live on Vercel.",
    tech:        ["JavaScript (ES6+)", "HTML5", "CSS3", "LocalStorage API", "YouTube API", "Vercel"],
    metrics:     ["6 emotion classes", "3 music genres per mood", "Live on Vercel"],
    github:      "https://github.com/aminaliaqatalibhatti-del/emotion-Based-Song-listening-app",
    live:        "https://emotion-based-song-listening-app.vercel.app/",
    caseStudy:   "",
    accent:      "#8B5CF6",
    category:    "AI Applications",
    featured:    true,
    status:      "Live",
    gradient:    "from-purple-600/20 via-purple-500/5 to-transparent",
    image:       "/projects/emotion-music.png",
    icon:        "🎵",
  },
  {
    id:          "unreal-assignment",
    title:       "Unreal Engine 5 — Assignment Project",
    subtitle:    "3D Scene & Gameplay Mechanics in UE5",
    description:
      "A hands-on Unreal Engine 5 project created as part of CEGA training at NASTP Lahore. Explores UE5 fundamentals including 3D scene composition, Blueprints visual scripting, actor placement, and basic gameplay mechanics — building practical skills in real-time game development.",
    longDescription:
      "Created during active UE5 training at NASTP Lahore (CEGA). Covers UE5 interface workflow, level design basics, Blueprint scripting, and scene lighting. Part of an ongoing learning path combining game development with AI-driven systems.",
    tech:        ["Unreal Engine 5", "Blueprints", "3D Scene Design", "Level Design"],
    metrics:     ["UE5 Blueprints", "3D scene composition", "NASTP CEGA training"],
    github:      "https://github.com/aminaliaqatalibhatti-del/assignmentunreal5",
    live:        "",
    caseStudy:   "",
    accent:      "#67E8F9",
    category:    "Unreal Engine",
    featured:    false,
    status:      "In Progress",
    gradient:    "from-sky-500/20 via-sky-400/5 to-transparent",
    image:       "/projects/unreal.png",
    icon:        "🎮",
  },
  {
    id:          "calculator-oop",
    title:       "OOP Calculator Engine",
    subtitle:    "C++ Object-Oriented Calculator with Advanced Operations",
    description:
      "A C++ calculator built from scratch using OOP principles — encapsulation, modularity, and reusability. Supports addition, subtraction, multiplication, division, exponentiation, and logarithm via a clean class-based architecture with switch-case dispatch.",
    longDescription:
      "Demonstrates core OOP concepts: class definition, member functions, encapsulation, and clean separation of concerns. User input drives a switch-based operation dispatcher. Designed for clarity, extensibility, and as a foundation for more advanced C++ projects.",
    tech:        ["C++", "OOP", "Encapsulation", "Modular Design"],
    metrics:     ["6 operation types", "Pure C++ OOP", "Extensible class design"],
    github:      "https://github.com/aminaliaqatalibhatti-del/calculator-using-oop",
    live:        "",
    caseStudy:   "",
    accent:      "#F59E0B",
    category:    "C++ / Systems",
    featured:    false,
    status:      "Open Source",
    gradient:    "from-amber-500/20 via-amber-400/5 to-transparent",
    image:       "/projects/calculator.png",
    icon:        "⚙️",
  },
  {
    id:          "snow-mountain",
    title:       "Snow Mountain: Diamond Hunter",
    subtitle:    "Three.js 3D Browser Survival Game",
    description:
      "A browser-based 3D snow mountain game featuring procedural terrain, collectible diamonds, survival gameplay, and keyboard-and-mouse controls.",
    longDescription:
      "Built with Three.js and vanilla JavaScript. Explore a snowy mountain, collect five diamonds, avoid incoming shots, and manage health and stamina. Play directly in the browser without installation.",
    tech:        ["Three.js", "JavaScript", "HTML5", "WebGL"],
    metrics:     ["Playable in browser", "Procedural mountain terrain", "GitHub Pages demo"],
    github:      "https://github.com/aminaliaqatalibhatti-del/snow-game",
    live:        "https://aminaliaqatalibhatti-del.github.io/snow-game/",
    caseStudy:   "",
    accent:      "#67E8F9",
    category:    "Web Development",
    featured:    true,
    status:      "Live",
    gradient:    "from-sky-500/20 via-sky-400/5 to-transparent",
    image:       "/projects/snow-mountain.png",
    icon:        "❄️",
  },
  {
    id:          "cafeteria-web",
    title:       "Café Website",
    subtitle:    "Responsive Café Website — HTML, CSS & JavaScript",
    description:
      "A clean, responsive café website built with HTML, CSS, and JavaScript, demonstrating semantic markup, responsive layouts, and practical UI design.",
    longDescription:
      "Part of ongoing independent web development practice. The source code is available on GitHub, with a deployed version hosted on Vercel.",
    tech:        ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
    metrics:     ["Responsive layout", "Semantic HTML5", "Live on Vercel"],
    github:      "https://github.com/aminaliaqatalibhatti-del/cafe",
    live:        "https://cafe-rho-flax.vercel.app",
    caseStudy:   "",
    accent:      "#FB7185",
    category:    "Web Development",
    featured:    false,
    status:      "Open Source",
    gradient:    "from-rose-500/20 via-rose-400/5 to-transparent",
    image:       "/projects/cafeteria.png",
    icon:        "🌐",
  },
];

/* ─── Certificates ──────────────────────────── */
export interface Certificate {
  name:          string;
  issuer:        string;
  status:        string;
  date?:         string;
  credentialId?: string;
  detail?:       string;
  description?:  string;
  icon:          string;
  color:         string;
  url:           string;
}

export const certifications: Certificate[] = [
  {
    name:         "AI with Python",
    issuer:       "DigiSkills.pk",
    status:       "Completed",
    credentialId: "NPVV8PTMK",
    icon:         "🧠",
    color:        "purple",
    url:          "",
  },
  {
    name:         "Alibaba Cloud AI Hackathon — Certificate of Participation",
    issuer:       "Alibaba Cloud × Alkhidmat Foundation × Cognix — Lahore Regional Evaluation",
    status:       "Participation",
    credentialId: "LHR-17OCT26-P00494-1",
    icon:         "🤖",
    color:        "indigo",
    url:          "",
  },
  {
    name:         "Ship with Kiro — Certificate of Achievement",
    issuer:       "AWS Student Builder Group, UET New Campus",
    status:       "Achievement",
    icon:         "☁️",
    color:        "blue",
    url:          "",
  },
  {
    name:         "Google AI Seekho Antigravity — Certificate of Participation",
    issuer:       "Google for Developers / AI Seekho",
    status:       "Participation",
    icon:         "🚀",
    color:        "cyan",
    url:          "",
  },
  {
    name:         "Zindigi Prize — Certificate of Appreciation",
    issuer:       "K-BIC, LCWU × Zindigi (JS Bank)",
    status:       "Appreciation",
    date:         "28 October 2026",
    detail:       "Team AI Studio · Team Recognition",
    description:  "Recognized for outstanding performance as a competitor in Zindigi Prize. Awarded to Team AI Studio.",
    icon:         "🏅",
    color:        "blue",
    url:          "",
  },
  {
    name:         "Unreal Engine Training — Certificate of Completion",
    issuer:       "NASTP Lahore — CEGA",
    status:       "Completion",
    detail:       "100 hours",
    icon:         "🎮",
    color:        "cyan",
    url:          "",
  },
  {
    name:         "UI/UX Design",
    issuer:       "DigiSkills.pk",
    status:       "Certificate listed",
    icon:         "🎨",
    color:        "indigo",
    url:          "",
  },
  {
    name:         "ICAP National Maths Championship — Certificate of Participation",
    issuer:       "ICAP",
    status:       "Participation",
    icon:         "➗",
    color:        "purple",
    url:          "",
  },
  {
    name:         "Science Exhibition — SDLC — Certificate of Merit",
    issuer:       "Science Exhibition",
    status:       "Merit",
    detail:       "Participant",
    icon:         "🔬",
    color:        "blue",
    url:          "",
  },
];
