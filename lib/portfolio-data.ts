export type ProjectCategory =
  | "AI & ML"
  | "Computer Vision & IoT"
  | "Full-Stack Web";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  architecture: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Work" | "Internship" | "Leadership";
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  location: string;
  period: string;
  status: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
  highlight: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export const profile = {
  name: "Harsith Chandrasekaran",
  shortName: "Harsith",
  headline: "Aspiring Data Scientist | AI & ML Enthusiast",
  subHeadline: "Co-Founder & Head Consultant at Nexora Dev Studio",
  location: "Tiruppur, Tamil Nadu, India",
  universityLocation: "Sonepat, Haryana",
  graduationYear: "2027",
  email: "harsithchandrasekar24@gmail.com",
  phone: "+91 75581 12196",
  phoneHref: "tel:+917558112196",
  portfolioUrl: "https://harsithchandrasekaran.vercel.app",
  githubUrl: "https://github.com/harsith-chandrasekaran",
  linkedinUrl: "https://www.linkedin.com/in/harsith-chandrasekaran-492a66298/",
  twitterUrl: "https://x.com/harsithchand",
  quorviaUrl: "https://quorvia-labs.vercel.app/",
  summary:
    "Final-year B.Tech student in Computer Science and Engineering (Data Science & AI), graduating in 2027, with hands-on experience in Python, data pipelines and computer-vision ML projects. Passionate about AI, data science and machine learning, and looking for an opportunity to apply these skills to real-world problems and keep learning. Also co-founded a web development studio delivering scalable custom platforms.",
  hobbies: ["Music", "Gaming", "Motorcycling", "Swimming", "Photography"],
};

export const projects: ProjectItem[] = [
  {
    slug: "pricesense",
    title: "PriceSense",
    subtitle: "AI Demand Forecasting & Pricing Intelligence Dashboard",
    category: "AI & ML",
    year: "2026",
    featured: true,
    summary:
      "End-to-end demand forecasting and dynamic pricing intelligence platform combining Gradient Boosting models, VADER sentiment analysis, and explainable pricing rules.",
    description:
      "PriceSense bridges predictive machine learning with commercial decision-making. Built with a React + Recharts analytics frontend and a JWT-authenticated Flask API backed by MySQL/SQLite, it forecasts product demand, scores market sentiment, surfaces inventory risk alerts, and supports persistent manager approvals for explainable rule-based pricing.",
    highlights: [
      "Built using React (Vite, Tailwind CSS, Recharts) and Flask (JWT) with MySQL/SQLite",
      "Trained Gradient Boosting models (scikit-learn / XGBoost) for demand forecasting",
      "Integrated VADER sentiment analysis to incorporate market signal context",
      "Designed for explainable rule-based pricing, inventory risk alerts, and persistent manager approvals",
    ],
    architecture: [
      "Client Dashboard: React, Vite, Tailwind CSS, and Recharts interactive time-series and margin visualizations",
      "API & Auth Layer: Flask backend with JWT authentication and persistent approval workflows",
      "ML & NLP Pipeline: scikit-learn & XGBoost demand forecasting paired with VADER sentiment scoring",
      "Storage Layer: Relational persistence via MySQL / SQLite for SKU history, alerts, and pricing decisions",
    ],
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Flask",
      "JWT",
      "MySQL",
      "SQLite",
      "scikit-learn",
      "XGBoost",
      "VADER",
    ],
    githubUrl: "https://github.com/harsith-chandrasekaran/pricesense",
  },
  {
    slug: "moodmuse",
    title: "MoodMuse",
    subtitle: "AI Facial Emotion Recognition & Music Recommender",
    category: "Computer Vision & IoT",
    year: "2026",
    featured: true,
    summary:
      "Real-time webcam facial emotion detection across 7 moods paired with mood-reactive UI theming and automated YouTube music playback.",
    description:
      "MoodMuse transforms live computer vision emotion signals into an adaptive music studio experience. Using OpenCV and DeepFace (TensorFlow/tf-keras) behind a Python Flask backend, the system classifies facial expressions across 7 distinct moods in real time, shifts the studio UI theme dynamically, and triggers YouTube Data API v3 playback with curated fallback tracks.",
    highlights: [
      "Built using Python, Flask, OpenCV, and DeepFace (TensorFlow / tf-keras)",
      "Dynamic HTML/CSS/JS studio interface with mood-reactive UI theming",
      "YouTube Data API v3 integration via google-api-python-client for automated playback and redirection",
      "Designed for real-time webcam emotion detection across 7 moods with curated track fallbacks",
    ],
    architecture: [
      "Vision Pipeline: Live webcam frame capture via OpenCV and 7-class emotion inference using DeepFace",
      "Backend Orchestration: Python Flask server coordinating inference responses and track selection",
      "Recommendation Layer: YouTube Data API v3 (google-api-python-client) with curated fallback playlists",
      "Adaptive Frontend: Custom HTML/CSS/JS studio UI that transitions colors and layout state per detected mood",
    ],
    techStack: [
      "Python",
      "Flask",
      "OpenCV",
      "DeepFace",
      "TensorFlow",
      "tf-keras",
      "YouTube Data API v3",
      "HTML/CSS/JS",
    ],
    githubUrl: "https://github.com/harsith-chandrasekaran/moodmuse",
  },
  {
    slug: "iot-gesture-recognition",
    title: "IoT Gesture Recognition System",
    subtitle: "Hardware Simulation for Smart Home Control",
    category: "Computer Vision & IoT",
    year: "2025",
    featured: true,
    summary:
      "Simulated smart home automation pipeline classifying live-feed hand gestures at low latency to control appliances over an MQTT layer.",
    description:
      "A real-time computer vision and IoT simulation system engineered for touchless smart home appliance control. Live camera feeds are processed through OpenCV and MediaPipe for hand landmark detection, classified with a Convolutional Neural Network (TensorFlow/PyTorch), and dispatched through a simulated MQTT control layer tuned for low-latency inference.",
    highlights: [
      "Simulated a smart home system that classifies live-feed hand gestures to control appliances in real time",
      "Built using OpenCV and MediaPipe for robust hand landmark and gesture detection",
      "Implemented a CNN (TensorFlow / PyTorch) for gesture classification",
      "Connected to a simulated MQTT-based control layer and optimized for low-latency inference",
    ],
    architecture: [
      "Capture & Landmarking: OpenCV video stream feeding MediaPipe hand keypoint extraction",
      "Inference Engine: Custom CNN model in TensorFlow / PyTorch trained for real-time gesture classification",
      "Control Messaging: Simulated MQTT broker/topic dispatch mapping gestures to appliance state toggles",
    ],
    techStack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "TensorFlow",
      "PyTorch",
      "CNN",
      "MQTT",
    ],
    githubUrl: "https://github.com/harsith-chandrasekaran",
  },
  {
    slug: "quorvia-labs",
    title: "Quorvia Labs",
    subtitle: "Responsive Web Platform & Brand Showcase",
    category: "Full-Stack Web",
    year: "2026",
    featured: true,
    summary:
      "Responsive service showcase website engineered with React, Next.js, and Tailwind CSS for cross-device compatibility and fast Vercel deployment.",
    description:
      "Designed and built the web presence for Quorvia Labs to showcase services cleanly and improve visitor engagement. Focused on modular responsive UI components, cross-device layout precision, and frontend performance optimization deployed on Vercel.",
    highlights: [
      "Designed and built a responsive website to showcase Quorvia Labs' services and improve user engagement",
      "Built with React / Next.js and Tailwind CSS with modular, reusable UI components",
      "Focused on cross-device compatibility and frontend performance optimization",
      "Deployed via Vercel with streamlined production delivery",
    ],
    architecture: [
      "Frontend Framework: React & Next.js App Router with Tailwind CSS utility architecture",
      "Responsive UI: Mobile-first component system verified across desktop, tablet, and mobile viewports",
      "Hosting & Edge Delivery: Deployed on Vercel for fast global delivery",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
    liveUrl: "https://quorvia-labs.vercel.app/",
    githubUrl: "https://github.com/harsith-chandrasekaran",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "nexora-dev-studio",
    role: "Co-Founder & Head Consultant",
    organization: "Nexora Dev Studio",
    period: "02/2026 – Present",
    type: "Work",
    summary:
      "Co-founded a custom web development studio, leading product direction, technical strategy, and end-to-end platform delivery.",
    highlights: [
      "Spearheaded product direction and technical strategy from the ground up to deliver scalable custom web platforms",
      "Led end-to-end digital development, aligning technical architecture with client business requirements",
    ],
    tags: ["Product Strategy", "System Architecture", "Full-Stack Web"],
  },
  {
    id: "verge-2026",
    role: "Organizer",
    organization: "Verge – The Technical Fest 2026",
    period: "02/2026 – 04/2026",
    type: "Leadership",
    summary:
      "Directed digital content pipelines and outreach campaigns in coordination with technical teams for the university technical fest.",
    highlights: [
      "Managed digital content pipelines, coordinating with technical teams for seamless platform integration",
      "Executed digital outreach and registration strategies to scale audience engagement and event attendance",
    ],
    tags: ["Content Pipelines", "Platform Integration", "Outreach"],
  },
  {
    id: "launched-global",
    role: "Data Science Intern",
    organization: "LaunchED Global",
    period: "10/2025 – 11/2025",
    type: "Internship",
    summary:
      "Applied Python-based analytical tooling to evaluate technical workflows and optimize active data pipelines.",
    highlights: [
      "Completed specialized training in Python-based tools for technical workflow analysis",
      "Leveraged this training to collaborate with technical teams and optimize active data pipelines",
    ],
    tags: ["Python", "Data Pipelines", "Workflow Analysis"],
  },
  {
    id: "webytes-srmuh",
    role: "Content Lead",
    organization: "Webytes (Tech Society at SRMUH)",
    period: "04/2024 – 08/2026",
    type: "Leadership",
    summary:
      "Led digital content initiatives and cross-team branding alignment for technical society events at SRM University.",
    highlights: [
      "Managed digital content initiatives and collaborated with technical teams to align branding and messaging for society events",
    ],
    tags: ["Digital Content", "Tech Community", "Branding"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    field: "Data Science & Artificial Intelligence",
    institution: "SRM University",
    location: "Sonepat, Haryana",
    period: "Expected 2027",
    status: "Final Year Undergraduate",
  },
  {
    degree: "Senior Secondary Education",
    institution: "Sri Nachammal Vidyavani Senior Secondary School",
    location: "Avinashi, Tamil Nadu",
    period: "2013 – 2023",
    status: "Completed",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "IBM Certifications",
    issuer: "IBM",
    focus: "Data Science, AI & Applied Machine Learning Coursework",
  },
  {
    title: "Python Web Development",
    issuer: "IPCS Global",
    focus: "Python Backend & Web Application Engineering",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "AI, ML & Deep Learning",
    description: "Modeling, NLP, computer vision & time-series",
    items: [
      "ML & Deep Learning",
      "NLP, CNN, RNN & LSTM",
      "Regression, Classification & Clustering",
      "EDA, Feature Engineering & Time Series",
    ],
    highlight: true,
  },
  {
    title: "ML Frameworks & Data Stack",
    description: "Python ecosystem, data pipelines & visualization",
    items: [
      "scikit-learn, XGBoost, TensorFlow, Keras & PyTorch",
      "OpenCV, MediaPipe, DeepFace & NLTK",
      "Pandas, NumPy & SciPy",
      "Matplotlib, Seaborn, Plotly & Recharts",
    ],
    highlight: true,
  },
  {
    title: "Full-Stack, Databases & Tools",
    description: "Scalable web platforms & production tooling",
    items: [
      "Python, SQL, MySQL & PostgreSQL",
      "React, Next.js, Vite, Tailwind CSS & Flask",
      "Git, GitHub & Vercel",
      "Jupyter, Google Colab & VS Code",
    ],
    highlight: false,
  },
];

export const technicalSkillGroups = [
  {
    label: "Core AI & Data Science",
    skills: [
      "ML",
      "DL",
      "NLP",
      "CNN",
      "RNN",
      "LSTM",
      "Regression",
      "Classification",
      "Clustering",
      "EDA",
      "Feature Engineering",
      "Time Series",
    ],
  },
  {
    label: "Languages & Databases",
    skills: ["Python", "SQL", "MySQL", "PostgreSQL", "TypeScript", "JavaScript"],
  },
  {
    label: "ML & Vision Libraries",
    skills: [
      "scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "XGBoost",
      "OpenCV",
      "NLTK",
      "MediaPipe",
      "DeepFace",
    ],
  },
  {
    label: "Data Analysis & Visualization",
    skills: [
      "Pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Recharts",
    ],
  },
  {
    label: "Web Engineering",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Flask (JWT)", "Vercel"],
  },
  {
    label: "Developer Tools",
    skills: ["Git", "GitHub", "Jupyter", "Colab", "VS Code"],
  },
];
