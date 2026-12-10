// Single source of truth for the site and the /cv page.
// Rule: every claim here must be verifiable. Leave a field out rather than guess.

export const personal = {
  name: "Amina Liaqat",
  roles: ["Computer Science undergraduate", "AI and full-stack developer"],
  summary:
    "I study computer science at Lahore College for Women University and build software that helps people respond to real problems. I have led teams at two national hackathons, building ReliefLink, a disaster-response platform, and PANIR, a healthcare platform, and I am working toward becoming an AI engineer.",
  email: "aminaliaqatalibhatti@gmail.com",
  linkedin: "https://www.linkedin.com/in/amina-liaqat",
  github: "https://github.com/aminaliaqatalibhatti-del",
  cv: "/Amina_Liaqat_CV.pdf",
  location: "Lahore, Pakistan",
  languages: "Urdu (native), English (professional), Korean (basic)",
};

export const about = [
  "I am happiest when something I imagined starts working for someone else. That took me from building 3D worlds and browser games to leading hackathon teams that built a live disaster-response map and a patient–doctor care platform.",
  "Technology cannot stop every disaster, but it can help people respond better when one happens. I want to turn intelligence into care wherever the need is greatest, and I am building the foundations for that through my degree, coursework in data structures, databases and networking, and projects that ship.",
];

export type Skill = { name: string; context: string };
export const skills: { group: string; items: Skill[] }[] = [
  { group: "Programming languages", items: [
    { name: "Python", context: "TripPilot AI's FastAPI backend; PANIR AI services; Flask OOP project" },
    { name: "C++", context: "Elevator control system, ATM simulation, calculator engine" },
    { name: "JavaScript", context: "ReliefLink dashboards and serverless API; TripPilot AI front end" },
    { name: "TypeScript", context: "This portfolio (Next.js)" },
    { name: "SQL", context: "ReliefLink PostgreSQL schema and migrations" },
  ]},
  { group: "Data structures & algorithms", items: [
    { name: "Coursework", context: "Data Structures & Algorithms, BS Computer Science" },
    { name: "Scheduling algorithms", context: "SCAN disk-style scheduling in the C++ elevator control system" },
  ]},
  { group: "Object-oriented programming", items: [
    { name: "Classes, encapsulation, modular design", context: "C++ elevator, ATM and calculator projects; OOP coursework" },
    { name: "OOP in Python", context: "Fictional travel story generator (Flask)" },
    { name: "Multithreading", context: "Concurrent elevator control in C++" },
  ]},
  { group: "Database management systems", items: [
    { name: "Coursework", context: "Database course, BS Computer Science" },
    { name: "PostgreSQL (Supabase)", context: "ReliefLink: relational schema, versioned migrations, row-level security setup" },
  ]},
  { group: "Software development", items: [
    { name: "REST API design", context: "ReliefLink's /api/v1 endpoints with a uniform response envelope" },
    { name: "Serverless deployment", context: "ReliefLink and TripPilot AI on Vercel" },
    { name: "Spec-driven development", context: "Kiro IDE, AWS Ship with Kiro challenge" },
    { name: "Software development life cycle", context: "SDLC 3D model project; hackathon delivery as team lead" },
  ]},
  { group: "Web & mobile", items: [
    { name: "React, Next.js, React Native, Node.js", context: "PANIR AI web and mobile clients; this portfolio" },
    { name: "FastAPI, Flask", context: "TripPilot AI; Flask story generator" },
    { name: "Leaflet, OpenStreetMap, OSRM", context: "ReliefLink disaster map and routing" },
    { name: "Three.js", context: "3D browser games" },
    { name: "HTML, CSS, Tailwind CSS", context: "All web projects" },
  ]},
  { group: "Artificial intelligence & machine learning", items: [
    { name: "LLM integration (Groq), prompt engineering", context: "ReliefLink multilingual assistant; TripPilot AI advisor" },
    { name: "Predictive modelling", context: "ReliefLink flood-risk prediction" },
    { name: "Logistic regression, scikit-learn, pandas, NumPy, Matplotlib", context: "Machine learning practice in Jupyter and Google Colab" },
    { name: "TensorFlow, PyTorch, deep learning, computer vision", context: "Introductory familiarity; not yet used in a project" },
  ]},
  { group: "Developer tools", items: [
    { name: "Git, GitHub, Vercel", context: "All projects are public and deployed from GitHub" },
    { name: "VS Code, Jupyter, Google Colab, Linux", context: "Daily development" },
    { name: "Unreal Engine 5", context: "NASTP Lahore (CEGA) training" },
  ]},
];

export type Project = {
  id: string; title: string; summary: string; role: string; year: string; status: string;
  problem: string; approach: string; architecture?: string[]; features: string[];
  challenges?: { challenge: string; solution: string }[]; data?: string;
  links?: string;
  stack: string[]; github?: string; live?: string; image?: string;
};

export const projects: Project[] = [
  {
    id: "relieflink", title: "ReliefLink", year: "2026", status: "Deployed",
    role: "Team lead and developer; Alibaba Cloud × Al-Khidmat Foundation AI Hackathon",
    summary: "A disaster-response platform that puts SOS requests, volunteers, hospitals and shelters on one live map.",
    problem: "During floods and earthquakes, help requests, volunteers and relief capacity are tracked in separate places, so responders cannot see where help is needed or where to send people.",
    approach: "One platform with three roles: citizens submit GPS-tagged help requests, volunteers claim tasks, and administrators run a command centre with a live map, alerts and statistics.",
    architecture: [
      "Static HTML/CSS/JS dashboards with no build step: citizen, volunteer and admin",
      "A single Vercel serverless function routes every /api/v1 request and talks to Supabase over REST",
      "Same-origin API, so no CORS configuration; dashboards fall back to sample data if the API is unreachable",
      "Open data: OpenStreetMap/Overpass, Nominatim, OSRM routing, USGS and GDACS disaster feeds, OpenWeatherMap",
      "First prototype used a Python FastAPI backend, later replaced by the serverless function",
    ],
    data: "PostgreSQL on Supabase with versioned migrations: users, volunteers, alerts, shelters, hospitals (with free-bed counts), rescue teams, risk zones, help requests and volunteer tasks.",
    features: ["GPS help requests and tracking", "Volunteer task claiming and progress logging", "Admin map, alert broadcast and volunteer verification", "Flood-risk prediction", "Multilingual AI assistant (Groq)", "Safe-route suggestions"],
    stack: ["JavaScript", "Vercel Functions", "Supabase/PostgreSQL", "Leaflet", "Groq", "Python/FastAPI (prototype)"],
    github: "https://github.com/aminaliaqatalibhatti-del/relieflink", live: "https://relieflink-neon.vercel.app",
  },
  {
    id: "panir", title: "PANIR AI", year: "2026", status: "Hackathon build",
    role: "Team leader; Google Anti Gravity Hackathon (AISECO)",
    summary: "A healthcare records and care-coordination platform with separate dashboards for patients, doctors and administrators.",
    problem: "Patient records, appointments and medication information are scattered, so patients and care teams work from incomplete information.",
    approach: "One backend with role-based access serving three purpose-built dashboards, plus an assistant that helps patients describe symptoms before an appointment.",
    architecture: [
      "Role-based access across Patient, Doctor and Administrator views",
      "React web client and React Native mobile client over a shared REST API",
      "Node.js and Python services; OTP plus biometric/PIN authentication",
    ],
    features: ["Health records", "AI symptom triage", "Appointments", "Medication tracking", "Notifications"],
    stack: ["React", "React Native", "Node.js", "Python", "REST APIs"],
  },
  {
    id: "trippilot", title: "TripPilot AI", year: "2026", status: "Deployed",
    role: "Independent developer; AWS Ship with Kiro submission",
    summary: "A travel planner that ranks 50+ destinations against a traveller's preferences and combines itinerary, budget, weather and routes in one app.",
    problem: "Planning a trip means switching between separate tools for ideas, routes, weather and budgets, none of which know the traveller's constraints.",
    approach: "Score each destination on five weighted factors (interests, budget, travel style, season, group size), recompute as preferences change, and attach weather, hotels and an AI advisor to the plan.",
    architecture: [
      "FastAPI backend deployed as Vercel serverless functions, split into auth, trips, destinations and AI routes",
      "Separate services for the itinerary engine, AI advisor, weather (live OpenWeatherMap with offline fallback) and places",
      "JavaScript front end; ranking recalculated with a 350 ms debounce on input",
      "First version ran on Flask (PythonAnywhere)",
    ],
    features: ["Personalised destination ranking", "Itinerary generation", "Budget tracking", "Weather and route planning", "AI travel advisor"],
    stack: ["Python", "FastAPI", "Flask", "JavaScript", "Vercel"],
    github: "https://github.com/aminaliaqatalibhatti-del/.kiro", live: "https://kiro-eight-ebon.vercel.app",
  },
  {
    id: "emotion-music", title: "Emotion Tracker", year: "2025", status: "Deployed",
    role: "Sole developer",
    summary: "A mood-logging app that suggests songs and comforting messages for how you feel, with a saved mood history.",
    problem: "Finding music that matches your mood usually means searching manually each time.",
    approach: "Map mood categories to curated Bollywood, Hollywood and Lollywood lists and keep a private mood history in the browser.",
    features: ["Mood logging", "Song suggestions across three industries", "Saved mood history", "Keyboard navigation and ARIA labelling"],
    stack: ["JavaScript", "HTML/CSS", "Music API integration", "Vercel"],
    github: "https://github.com/aminaliaqatalibhatti-del/emotion-Based-Song-listening-app", live: "https://emotion-based-song-listening-app.vercel.app",
  },
];

export const moreProjects = [
  { title: "Snow Mountain: Diamond Hunter", note: "3D browser game", stack: "Three.js", github: "https://github.com/aminaliaqatalibhatti-del/snow-game", live: "https://aminaliaqatalibhatti-del.github.io/snow-game/" },
  { title: "Project NOVA: Crystal Survival", note: "3D browser game", stack: "Three.js" },
  { title: "Elevator control system", note: "SCAN scheduling with multithreading", stack: "C++" },
  { title: "ATM simulation", note: "Object-oriented banking flow", stack: "C++" },
  { title: "Calculator engine", note: "Class-based operation dispatch", stack: "C++", github: "https://github.com/aminaliaqatalibhatti-del/calculator-using-oop" },
  { title: "Fictional travel story generator", note: "Object-oriented web app", stack: "Flask" },
  { title: "Café website", note: "Responsive static site", stack: "HTML, CSS, JavaScript", github: "https://github.com/aminaliaqatalibhatti-del/cafe", live: "https://cafe-rho-flax.vercel.app" },
  { title: "Unreal Engine 5 scene", note: "NASTP CEGA training assignment", stack: "UE5 Blueprints", github: "https://github.com/aminaliaqatalibhatti-del/assignmentunreal5" },
];

export const education = [
  { degree: "BS Computer Science", school: "Lahore College for Women University", period: "2026 – present",
    result: "", coursework: ["Programming Fundamentals", "Object-Oriented Programming", "Data Structures & Algorithms", "Database Systems", "Computer Networking"] },
  { degree: "Intermediate in Computer Science (ICS)", school: "Govt. Graduate College for Women, Model Town, Lahore", period: "2024 – 2025",
    result: "Grade A+", coursework: ["SDLC 3D model project"] },
  { degree: "Matriculation (Computer Science)", school: "Lahore", period: "2022 – 2023", result: "Grade A+", coursework: [] },
];

export const research = {
  statement: "These are areas I want to study and contribute to. I have not yet completed or published research.",
  interests: [
    { area: "Artificial intelligence", note: "How systems reason and make decisions under uncertainty." },
    { area: "Machine learning", note: "Learning from data, and when simple models are enough." },
    { area: "Intelligent systems", note: "AI for crisis response and care, as explored in ReliefLink and PANIR." },
    { area: "Data science", note: "Turning real-world data, such as disaster feeds and health records, into decisions." },
    { area: "Advanced computing & emerging technologies", note: "Agentic development tools and real-time 3D." },
  ],
};

export const experience = [
  { role: "Social Volunteer Management Intern", org: "Alkhidmat Foundation Pakistan", period: "2026 – present", place: "Hybrid, Lahore",
    points: ["Coordinate volunteer recruitment, onboarding and scheduling across welfare programmes", "Keep volunteer records and programme documentation for reporting", "Relay tasks and queries between volunteers, team leads and programme managers"] },
  { role: "Independent software developer", org: "Self-directed", period: "2024 – present", place: "Remote",
    points: ["Design, build and deploy personal projects in Python, JavaScript and C++", "Learn new tools by shipping: Flask, deployment platforms, spec-driven development"] },
];

export const achievements = [
  { title: "Team lead, Alibaba Cloud × Al-Khidmat Foundation AI Hackathon", by: "Alibaba Cloud and Al-Khidmat Foundation", date: "2026", kind: "Competition", note: "Led the team that built ReliefLink." },
  { title: "Team leader, Google Anti Gravity Hackathon (AISECO)", by: "Google for Developers and Ministry of IT & Telecom", date: "2026", kind: "Competition", note: "Built PANIR AI; certificate of achievement." },
  { title: "Ship with Kiro, certificate of achievement", by: "AWS Student Builder Group, UET New Campus", date: "2026", kind: "Competition", note: "Built TripPilot AI." },
  { title: "AI with Python", by: "DigiSkills.pk", date: "", kind: "Certification" },
  { title: "User Interface (UI/UX) Design", by: "DigiSkills.pk", date: "", kind: "Certification" },
  { title: "Unreal Engine 5", by: "NASTP Lahore (CEGA)", date: "", kind: "Certification" },
  { title: "SDLC 3D model, certificate of participation", by: "Govt. Graduate College for Women, Model Town", date: "2024 – 2025", kind: "Academic" },
  { title: "ICAP National Student Competition, certificate of participation", by: "Institute of Chartered Accountants of Pakistan", date: "2024 – 2025", kind: "Competition" },
];

export const nav = [
  ["overview", "Overview"], ["about", "About"], ["skills", "Technical skills"], ["projects", "Projects"],
  ["education", "Education"], ["research", "Research interests"], ["experience", "Experience"],
  ["achievements", "Achievements"], ["contact", "Contact"],
] as const;
