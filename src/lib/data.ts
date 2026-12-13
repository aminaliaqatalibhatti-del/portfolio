export const personal = {
  name:     "Amina Liaqat",
  title:    "AI & Software Developer",
  tagline:  "Backend Development, Software Engineering and AI-Powered Applications",
  bio:      "I am a Computer Science undergraduate at Lahore College for Women University, focused on Artificial Intelligence, Backend Development, and Software Engineering. I build practical software applications through independent development, academic projects, and hackathon participation.",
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
  { value: "8+", label: "Projects"     },
  { value: "3+", label: "Hackathons"   },
  { value: "9+", label: "Certificates" },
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
      "Developing independent software projects with a focus on backend development, Python, REST APIs, database integration, and software architecture. Maintaining GitHub repositories and building practical applications through self-directed development.",
    highlights: [],
    tech:        ["Python", "FastAPI", "Flask", "REST APIs", "Supabase", "PostgreSQL", "Git", "GitHub"],
    color:       "blue",
    icon:        "💻",
    accentColor: "#3B82F6",
    category:    "Software Development",
  },
  {
    role:        "Team Lead & Developer — ReliefLink",
    company:     "Alibaba Cloud AI Hackathon Pakistan",
    type:        "Hackathon",
    period:      "2026",
    location:    "Lahore, Pakistan",
    description:
      "Led the development team in building ReliefLink, an AI-powered disaster-response platform. Contributed to project planning, backend development, system integration, and coordination of team activities.",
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
    role:        "Team Leader — Google Anti Gravity Hackathon",
    company:     "Project: PANIR AI",
    type:        "Hackathon",
    period:      "2026",
    location:    "Pakistan",
    description:
      "Led a team in developing PANIR AI, a healthcare management and patient-care coordination platform. Coordinated team responsibilities and contributed to project development and final submission.",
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
    degree:     "BS Computer Science (In Progress)",
    school:     "Lahore College for Women University",
    period:     "2026 – 2029",
    location:   "Lahore, Pakistan",
    gradeLabel: "GPA",
    gpa:        "3.26 / 4.0",
    highlights: [
      "Programming Fundamentals — Grade A+",
      "Data Structures & Algorithms — currently enrolled",
      "Computer Networks — currently enrolled",
    ],
    icon: "🎓",
  },
  {
    degree:     "Intermediate in Computer Science (ICS)",
    school:     "Govt. Graduate College for Women, Model Town",
    period:     "2024 – 2025",
    location:   "Lahore, Pakistan",
    gradeLabel: "Grade",
    gpa:        "A+",
    highlights: [
      "Completed Intermediate in Computer Science with Grade A+",
      "Completed an SDLC project",
    ],
    icon: "🏛️",
  },
  {
    degree:     "Matriculation — Computer Science",
    school:     "Secondary School, Lahore",
    period:     "2022 – 2023",
    location:   "Lahore, Pakistan",
    gradeLabel: "Grade",
    gpa:        "A+",
    highlights: [
      "Completed Matriculation with Grade A+",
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
    "React", "Next.js", "React Native", "HTML", "CSS", "Tailwind CSS", "Three.js",
  ],
  "Artificial Intelligence & Machine Learning": [
    "Machine Learning Fundamentals", "Logistic Regression", "Generative AI",
    "LLM Integration", "Prompt Engineering", "NLP",
  ],
  "Databases": [
    "PostgreSQL", "Supabase",
  ],
  "Developer Tools & Platforms": [
    "Git", "GitHub", "Vercel", "Jupyter Notebook", "Google Colab", "VS Code", "Linux", "Unreal Engine 5",
  ],
};

/* ─── Projects ──────────────────────────────── */
export interface Project {
  id:           string;
  title:        string;
  subtitle:     string;
  problem?:     string;
  description:  string;
  ai?:          string;
  contribution: string;
  tech:         string[];
  github:       string;
  live:         string;
  screenshot?:  string;
  accent:       string;
  category:     string;
  featured:     boolean;
  status:       string;
}

export const projects: Project[] = [
  {
    id:           "relieflink",
    title:        "ReliefLink",
    subtitle:     "Disaster Response Coordination Platform",
    problem:      "During a disaster, help requests, volunteers, shelters and hospitals have to be coordinated quickly.",
    description:  "Citizens submit GPS-tagged help requests, volunteers claim and track tasks, and an admin dashboard shows requests, alerts, shelters and hospitals on a live map.",
    ai:           "An AI Copilot chat: a citizen describes an emergency in English, Urdu or Roman Urdu, and a large language model returns a structured triage (incident type, needs, urgency). Safety tips and follow-up questions are rule-based.",
    contribution: "Team Lead at the Alibaba Cloud AI Hackathon Pakistan 2026, working with teammates on a shared repository. My commits cover the API and Supabase migrations, phone-and-password sign-up and sign-in, user settings, the AI Copilot chat page, and features such as flood-risk prediction, the Safe Route Planner and the mesh network.",
    tech:         ["JavaScript", "HTML/CSS", "Vercel Serverless", "Supabase", "PostgreSQL", "Leaflet", "Gemini / Groq APIs"],
    github:       "https://github.com/aminaliaqatalibhatti-del/relieflink",
    live:         "https://relieflink-neon.vercel.app",
    accent:       "#7CA89A",
    category:     "AI Applications",
    featured:     true,
    status:       "Live",
  },
  {
    id:           "panir-ai",
    title:        "PANIR AI",
    subtitle:     "Patient Care Coordination Platform",
    problem:      "Patient records and care coordination between patients, doctors and administrators can be fragmented.",
    description:  "A healthcare management platform with separate Patient, Doctor and Administrator dashboards for coordinating patient care.",
    contribution: "Team Leader at the Google Anti Gravity Hackathon (AISECO) 2026: coordinated team responsibilities, contributed to development, and guided the team to the final submission.",
    tech:         ["React", "React Native", "Node.js", "Python"],
    github:       "",
    live:         "",
    accent:       "#06B6D4",
    category:     "AI Applications",
    featured:     true,
    status:       "Hackathon",
  },
  {
    id:           "trippilot-ai",
    title:        "TripPilot AI",
    subtitle:     "Travel Planning Platform",
    problem:      "Planning a trip usually means switching between separate tools for itineraries, budgets, weather and maps.",
    description:  "Suggests destinations by scoring them on interests, budget, travel style, season and group size, and combines itinerary planning, budget tracking, weather and Google Maps routes in one app.",
    ai:           "Rule-based recommendation scoring and a knowledge-based travel advisor chat. It does not call an external LLM.",
    contribution: "Independent project: designed and built the application (all commits in the repository are mine) and submitted it to the Ship with Kiro challenge.",
    tech:         ["Python", "FastAPI", "JavaScript", "HTML/CSS", "Google Maps API", "Vercel"],
    github:       "https://github.com/aminaliaqatalibhatti-del/.kiro",
    live:         "https://kiro-eight-ebon.vercel.app",
    accent:       "#3B82F6",
    category:     "AI Applications",
    featured:     true,
    status:       "Live",
  },
  {
    id:           "emotion-music",
    title:        "Emotion-Based Music Recommender",
    subtitle:     "Mood-Based Song Recommendation Web App",
    problem:      "Finding music that fits how you feel at the moment.",
    description:  "The user selects one of six moods and gets song suggestions across Bollywood, Hollywood and Lollywood, can play them on YouTube, and keeps a mood history in the browser. The mood is chosen manually; it is not detected automatically.",
    ai:           "None. Songs come from a fixed list for each mood, so this is a rule-based app, not a machine learning model.",
    contribution: "Independent project: designed and built with HTML, CSS and JavaScript.",
    tech:         ["JavaScript", "HTML5", "CSS3", "LocalStorage", "YouTube", "Vercel"],
    github:       "https://github.com/aminaliaqatalibhatti-del/emotion-Based-Song-listening-app",
    live:         "https://emotion-based-song-listening-app.vercel.app/",
    accent:       "#8B5CF6",
    category:     "Web Development",
    featured:     true,
    status:       "Live",
  },
  {
    id:           "snow-mountain",
    title:        "Snow Mountain: Diamond Hunter",
    subtitle:     "Three.js Browser Game",
    description:  "A browser-based 3D game with generated terrain, collectible diamonds, and health and stamina to manage, played with keyboard and mouse.",
    contribution: "Independent project built with Three.js and JavaScript.",
    tech:         ["Three.js", "JavaScript", "HTML5"],
    github:       "https://github.com/aminaliaqatalibhatti-del/snow-game",
    live:         "https://aminaliaqatalibhatti-del.github.io/snow-game/",
    accent:       "#67E8F9",
    category:     "Web Development",
    featured:     false,
    status:       "Live",
  },
  {
    id:           "cafeteria-web",
    title:        "Café Website",
    subtitle:     "Responsive Café Website",
    description:  "A responsive café website built to practise semantic HTML, CSS layout and JavaScript.",
    contribution: "Independent web development practice project.",
    tech:         ["HTML5", "CSS3", "JavaScript", "Vercel"],
    github:       "https://github.com/aminaliaqatalibhatti-del/cafe",
    live:         "https://cafe-rho-flax.vercel.app",
    accent:       "#FB7185",
    category:     "Web Development",
    featured:     false,
    status:       "Live",
  },
  {
    id:           "calculator-oop",
    title:        "OOP Calculator",
    subtitle:     "C++ Object-Oriented Calculator",
    description:  "A C++ calculator that uses a class for addition, subtraction, multiplication, division, exponent and logarithm operations, selected through a switch statement.",
    contribution: "Independent practice project on encapsulation, modularity and reusability.",
    tech:         ["C++", "OOP"],
    github:       "https://github.com/aminaliaqatalibhatti-del/calculator-using-oop",
    live:         "",
    accent:       "#F59E0B",
    category:     "C++ / Systems",
    featured:     false,
    status:       "Open Source",
  },
  {
    id:           "unreal-assignment",
    title:        "Unreal Engine 5 Assignment",
    subtitle:     "UE5 Training Project",
    description:  "An assignment project from Unreal Engine 5 training covering scene composition and Blueprint visual scripting.",
    contribution: "Assignment completed during the NASTP Lahore (CEGA) Unreal Engine training.",
    tech:         ["Unreal Engine 5", "Blueprints"],
    github:       "https://github.com/aminaliaqatalibhatti-del/assignmentunreal5",
    live:         "",
    accent:       "#67E8F9",
    category:     "Unreal Engine",
    featured:     false,
    status:       "Training",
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
  image?:        string;
  verifyUrl?:    string;
  icon:          string;
  color:         string;
}

export const certifications: Certificate[] = [
  {
    name:         "AI with Python — DigiSkills",
    image:        "/certificates/digiskills-ai-with-python.jpg",
    issuer:       "DigiSkills.pk",
    status:       "Completed",
    credentialId: "NPVV8PTMK",
    icon:         "🧠",
    color:        "purple",
  },
  {
    name:         "UI/UX & Webflow — DigiSkills",
    image:        "/certificates/digiskills-ui-ux-webflow.jpg",
    issuer:       "DigiSkills.pk",
    status:       "Completed",
    credentialId: "GTDX55KMK",
    icon:         "🎨",
    color:        "indigo",
  },
  {
    name:         "Unreal Engine 5 — 100 Hours Training",
    image:        "/certificates/unreal-engine-training.jpg",
    issuer:       "NASTP Lahore — CEGA",
    status:       "Completion",
    detail:       "100 hours",
    icon:         "🎮",
    color:        "cyan",
  },
  {
    name:         "Ship with Kiro — Certificate of Achievement",
    image:        "/certificates/ship-with-kiro.jpg",
    issuer:       "AWS Student Builder Group, UET New Campus",
    status:       "Achievement",
    icon:         "☁️",
    color:        "blue",
  },
  {
    name:         "Google AI Seekho Antigravity — Certificate of Participation",
    image:        "/certificates/google-ai-seekho.jpg",
    issuer:       "Google for Developers / AI Seekho",
    status:       "Participation",
    icon:         "🚀",
    color:        "cyan",
  },
  {
    name:         "Alibaba Cloud AI Hackathon — Certificate of Participation",
    image:        "/certificates/alibaba-cloud-ai-hackathon.jpg",
    issuer:       "Alibaba Cloud × Alkhidmat Foundation × Cognix — Lahore Regional Evaluation",
    status:       "Participation",
    credentialId: "LHR-17OCT26-P00494-1",
    icon:         "🤖",
    color:        "indigo",
  },
  {
    name:         "ICAP National Maths Championship — Certificate of Participation",
    image:        "/certificates/icap-maths-championship.jpg",
    issuer:       "ICAP",
    status:       "Participation",
    icon:         "➗",
    color:        "purple",
  },
  {
    name:         "Science Exhibition — Certificate of Merit",
    image:        "/certificates/science-exhibition-sdlc.jpg",
    issuer:       "Science Exhibition",
    status:       "Merit",
    detail:       "SDLC project · Participant",
    icon:         "🔬",
    color:        "blue",
  },
  {
    name:         "Zindigi Prize — Certificate of Appreciation",
    image:        "/certificates/zindigi-prize.jpg",
    issuer:       "K-BIC, LCWU",
    status:       "Team recognition",
    date:         "28 October 2026",
    detail:       "Presented to AI Studio (team)",
    description:  "Recognition: Outstanding Performance as a Competitor. This certificate was presented to the team AI Studio, not to an individual.",
    icon:         "🏅",
    color:        "blue",
  },
];

/* ─── Beyond Technology ─────────────────────── */
export interface BeyondItem {
  title:       string;
  subtitle:    string;
  description: string;
  platform:    "instagram" | "youtube";
  handle:      string;
  url:         string;
  linkLabel:   string;
  color:       "gold" | "lavender";
  /** Optional: paths in /public (e.g. "/beyond/rising-apron-1.jpg"). Gallery renders only if provided. */
  images?:     { src: string; alt: string }[];
}

export const beyondTechnology: BeyondItem[] = [
  {
    title:       "Rising Apron",
    subtitle:    "Baking & Creative Work",
    description: "My personal baking and creative interest, shared on Instagram.",
    platform:    "instagram",
    handle:      "@rising_apron",
    url:         "https://www.instagram.com/rising_apron/",
    linkLabel:   "View on Instagram",
    color:       "gold",
  },
  {
    title:       "Amara Bhatti",
    subtitle:    "AI Content Creation",
    description: "Short-form AI video content creation on YouTube.",
    platform:    "youtube",
    handle:      "@amarabhatti.14",
    url:         "https://youtube.com/@amarabhatti.14",
    linkLabel:   "Watch on YouTube",
    color:       "lavender",
  },
];

/* ─── Research Interests ────────────────────── */
export interface ResearchInterest {
  title:       string;
  description: string;
}

export const researchInterests: ResearchInterest[] = [
  {
    title:       "Artificial Intelligence",
    description: "How intelligent systems are designed and applied to real-world problems such as emergency response and healthcare coordination.",
  },
  {
    title:       "Machine Learning",
    description: "Building a foundation in machine learning fundamentals, including logistic regression, alongside the AI with Python training.",
  },
  {
    title:       "Generative AI & Large Language Models",
    description: "Exploring how language models can be integrated into applications, including prompt design and structured outputs.",
  },
];
