/* ============================================================
   Salman Khan — portfolio content data
   Single source of truth for all rendered content.
   Anything marked `verify: true` or `null` is a placeholder.
   ============================================================ */

window.SITE = {
  profile: {
    name: "Salman Khan",
    title: "AI Engineer | Machine Learning Developer | Creative Technologist",
    location: "Mardan, Khyber Pakhtunkhwa, Pakistan",
    email: "khanhackersalman@gmail.com",
    github: "https://github.com/itxsalmannkhann",
    githubHandle: "itxsalmannkhann",
    linkedin: null, // to be provided
    phone: null,    // to be provided
    university: "Abdul Wali Khan University Mardan (AWKUM)",
    degree: "Bachelor's in Computer Science (Artificial Intelligence)",
    graduation: "2027",
    languages: [
      { name: "Pashto", level: "Native" },
      { name: "Urdu", level: "Intermediate" },
      { name: "English", level: "Intermediate" }
    ]
  },

  education: [
    {
      period: "2023 — 2027",
      status: "In progress",
      institution: "Abdul Wali Khan University Mardan",
      short: "AWKUM",
      credential: "Bachelor's in Computer Science — Artificial Intelligence",
      detail: "Coursework spanning artificial intelligence, machine learning, deep learning, neural networks, computer vision, natural language processing, data science, software engineering and programming.",
      tags: ["AI", "Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Data Science"]
    },
    {
      period: "2023",
      status: "Completed",
      institution: "Glorious Group of Schools and Colleges, Swabi",
      short: "FSc",
      credential: "FSc Computer Science",
      detail: "Secured 1st Position in Computer Science at Mardan Board — the academic milestone that started the move toward AI and engineering.",
      highlight: "1st Position, Computer Science — Mardan Board",
      tags: ["Computer Science", "Mardan Board"]
    },
    {
      period: "2021",
      status: "Completed",
      institution: "Government Higher Secondary School Topi, Swabi",
      short: "Matric",
      credential: "Matriculation",
      detail: "Secondary school foundation in science and mathematics.",
      tags: []
    }
  ],

  experience: [
    {
      role: "Web Developer · Graphic Designer · Video Editor",
      org: "AJ Digital Marketing Agency",
      orgShort: "AJ Digital",
      place: "Mardan, Pakistan",
      period: "2023 — Present",
      url: "https://ajdigitalagency.com/",
      summary: "Hands-on production work across websites, brand visuals, video and social content for a digital marketing agency — the practical grounding that runs alongside my AI studies.",
      groups: [
        {
          label: "Web Development",
          items: [
            "Building and managing WordPress sites, including Elementor Pro builds",
            "Customising themes, plugins and page builders",
            "Shopify and Wix storefront work",
            "Responsive design, customisation and front-end exploration"
          ]
        },
        {
          label: "Graphic Design",
          items: [
            "Social media posts, banners and campaign creatives",
            "Visual content for digital campaigns",
            "Photoshop, Illustrator, Figma, Adobe XD and Canva"
          ]
        },
        {
          label: "Video Editing",
          items: [
            "Promotional videos and marketing reels",
            "Short-form social content",
            "Premiere Pro, After Effects, CapCut and Filmora"
          ]
        },
        {
          label: "Digital Marketing",
          items: [
            "Content management across Facebook, Instagram and YouTube",
            "Supporting online brand communication",
            "Experimenting with AI creative and productivity tooling"
          ]
        }
      ]
    }
  ],

  skillGroups: [
    {
      id: "ai",
      label: "AI & Machine Learning",
      note: "Primary focus",
      strength: 3,
      items: [
        { name: "Machine Learning", level: "working" },
        { name: "Deep Learning", level: "working" },
        { name: "Neural Networks", level: "working" },
        { name: "Computer Vision", level: "working" },
        { name: "Natural Language Processing", level: "learning" },
        { name: "Generative AI", level: "learning" },
        { name: "Multimodal AI", level: "learning" },
        { name: "Intelligent Automation", level: "learning" },
        { name: "Model Training", level: "working" },
        { name: "Data Analysis", level: "working" }
      ]
    },
    {
      id: "languages",
      label: "Programming",
      note: "Python is the strongest",
      strength: 3,
      items: [
        { name: "Python", level: "strong" },
        { name: "C++", level: "working" },
        { name: "JavaScript", level: "learning" },
        { name: "HTML", level: "working" },
        { name: "CSS", level: "working" }
      ]
    },
    {
      id: "ml",
      label: "ML & Data Ecosystem",
      note: "",
      strength: 3,
      items: [
        { name: "PyTorch", level: "working" },
        { name: "Scikit-learn", level: "working" },
        { name: "Pandas", level: "working" },
        { name: "NumPy", level: "working" },
        { name: "OpenCV", level: "working" },
        { name: "MediaPipe", level: "working" },
        { name: "Streamlit", level: "working" },
        { name: "Preprocessing", level: "working" },
        { name: "Model Evaluation", level: "working" }
      ]
    },
    {
      id: "web",
      label: "Web Engineering",
      note: "",
      strength: 2,
      items: [
        { name: "WordPress", level: "strong" },
        { name: "Elementor Pro", level: "strong" },
        { name: "Shopify", level: "working" },
        { name: "Wix", level: "working" },
        { name: "React", level: "learning" },
        { name: "Next.js", level: "learning" },
        { name: "Tailwind CSS", level: "learning" },
        { name: "FastAPI", level: "learning" },
        { name: "REST APIs", level: "learning" }
      ]
    },
    {
      id: "creative",
      label: "Creative & Design",
      note: "Professional practice",
      strength: 3,
      items: [
        { name: "Photoshop", level: "strong" },
        { name: "Illustrator", level: "working" },
        { name: "Figma", level: "working" },
        { name: "Adobe XD", level: "working" },
        { name: "Canva", level: "strong" },
        { name: "Premiere Pro", level: "working" },
        { name: "After Effects", level: "working" },
        { name: "CapCut", level: "strong" },
        { name: "Filmora", level: "working" }
      ]
    },
    {
      id: "emerging",
      label: "Emerging & Tooling",
      note: "Actively exploring",
      strength: 1,
      items: [
        { name: "Git", level: "working" },
        { name: "GitHub", level: "working" },
        { name: "n8n Automation", level: "working" },
        { name: "RAG Systems", level: "learning" },
        { name: "AI Chatbots", level: "learning" },
        { name: "Blockchain", level: "learning" },
        { name: "Smart Contracts", level: "learning" },
        { name: "Federated Learning", level: "learning" },
        { name: "Robotics", level: "learning" },
        { name: "3D Visualisation", level: "learning" }
      ]
    }
  ],

  projects: [
    {
      id: "digiconstruct",
      num: "01",
      title: "DigiConstruct AI",
      kind: "flagship",
      categories: ["Artificial Intelligence", "Computer Vision", "Generative Design"],
      status: "in-progress",
      statusLabel: "In development",
      statusNote: "Final year project direction. RPLAN dataset acquired; annotation extraction and image–annotation pairing in progress.",
      year: "2026 —",
      tagline: "Natural language and floor-plan images, translated into structured architectural layouts.",
      problem: "Architectural briefs arrive as prose, sketches and scanned floor plans. Turning that unstructured input into a usable, structured layout is slow and largely manual.",
      approach: "A pipeline that reads both text requirements and floor-plan imagery, then reasons about rooms, boundaries and dimensions before proposing a structured layout.",
      features: [
        "Natural-language architectural requirements",
        "AI-powered floor-plan understanding",
        "Room detection and classification",
        "Room boundary extraction",
        "Dimension estimation",
        "Semantic segmentation",
        "Layout interpretation and generation",
        "Potential 2D/3D visualisation"
      ],
      stack: ["Python", "Computer Vision", "RPLAN Dataset", "Groq API", "Vision-language models", "Segmentation"],
      links: [],
      diagram: "floorplan"
    },
    {
      id: "cancer-omics",
      num: "02",
      title: "Cancer Multi-Omics Intelligence Platform",
      kind: "research",
      categories: ["Machine Learning", "Bioinformatics", "Healthcare Research"],
      status: "prototype",
      statusLabel: "Hackathon prototype",
      statusNote: "Research prototype built at NeoHacks GIKI Edition 2025 with team Bits Buddies. Not a clinically validated product.",
      year: "2025",
      tagline: "Multimodal learning across genomic, transcriptomic and epigenomic data.",
      problem: "Cancer classification typically leans on a single data modality, missing the complementary signal that other biological layers carry.",
      approach: "An end-to-end platform that fuses multi-omics modalities for classification and stage prediction, with stratified validation and leakage controls built into the pipeline.",
      features: [
        "TCGA-HNSC dataset integration",
        "Genomic, transcriptomic and epigenomic fusion",
        "ML-based cancer classification",
        "Stage prediction",
        "Biomarker discovery exploration",
        "Five-fold stratified validation",
        "Data-leakage prevention"
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "TCGA-HNSC", "Multimodal ML"],
      links: [],
      diagram: "omics"
    },
    {
      id: "poisonproof",
      num: "03",
      title: "PoisonProof AI",
      kind: "research",
      categories: ["AI Security", "Blockchain", "Federated Learning"],
      status: "concept",
      statusLabel: "Concept & prototype",
      statusNote: "Hackathon exploration. Architecture and verification approach designed; deployment not verified.",
      year: "2025",
      tagline: "A transparent audit trail for collaborative model training.",
      problem: "In federated learning, participants contribute model updates that the aggregator cannot easily inspect. A malicious contribution can quietly poison the shared model.",
      approach: "Evaluate incoming updates for suspicious behaviour, reject what fails verification, and anchor contribution records on-chain so the training history stays auditable.",
      features: [
        "Collaborative and federated learning",
        "Model-update validation",
        "Malicious contribution detection",
        "Suspicious update rejection",
        "Model fingerprint verification",
        "Blockchain-based audit trails",
        "Smart contract integration"
      ],
      stack: ["Python", "PyTorch", "Flower", "Scikit-learn", "Solidity", "Hardhat", "Avalanche Fuji", "FastAPI", "Next.js"],
      links: [],
      diagram: "federated"
    },
    {
      id: "gesture",
      num: "04",
      title: "Gesture-Based Presentation Controller",
      kind: "build",
      categories: ["Computer Vision", "Human–Computer Interaction"],
      status: "built",
      statusLabel: "Working build",
      statusNote: "Real-time webcam gesture control running locally.",
      year: "2024",
      tagline: "Slides that move when you move — no clicker, no keyboard.",
      problem: "Presenters are tethered to a clicker or laptop, which breaks eye contact and pacing during a talk.",
      approach: "Hand landmarks are tracked from a webcam feed, classified into a small gesture vocabulary, and mapped to slide navigation events.",
      features: [
        "Real-time hand detection",
        "Gesture recognition from webcam input",
        "Touch-free slide navigation",
        "Low-latency control loop"
      ],
      stack: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      links: [],
      diagram: "gesture"
    },
    {
      id: "crop-yield",
      num: "05",
      title: "AI-Based Crop Yield Prediction",
      kind: "build",
      categories: ["Machine Learning", "Agriculture", "Data Science"],
      status: "built",
      statusLabel: "Working build",
      statusNote: "Trained regression models served through a Streamlit interface.",
      year: "2024",
      tagline: "Data-driven decision support for agricultural planning.",
      problem: "Yield planning is often driven by intuition rather than measurable inputs, leaving growers exposed to avoidable variance.",
      approach: "Structured agricultural features are cleaned and engineered into a training set, then used to fit regression models exposed through a simple prediction interface.",
      features: [
        "Feature engineering on structured data",
        "Regression model training and comparison",
        "Streamlit prediction interface",
        "Data-driven decision support"
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit"],
      links: [],
      diagram: "crop"
    },
    {
      id: "attendance",
      num: "06",
      title: "QR-Based Attendance Management",
      kind: "build",
      categories: ["Software Development", "Automation", "University"],
      status: "concept",
      statusLabel: "System design",
      statusNote: "Designed for university course use; core flow mapped, implementation ongoing.",
      year: "2025",
      tagline: "Replace roll-call with a scan.",
      problem: "Manual attendance consumes lecture time, is easy to falsify and produces records that are painful to consolidate.",
      approach: "Each session issues a scannable code tied to that class and time window; students scan, attendance records itself, and staff get a single consolidated view.",
      features: [
        "Session-scoped QR codes",
        "Student check-in flow",
        "Digital attendance records",
        "Reduced manual processing"
      ],
      stack: ["Web", "QR generation", "Database"],
      links: [],
      diagram: "attendance"
    }
  ],

  explorations: [
    { title: "AI Search & Rescue Drone / Robot", detail: "Raspberry Pi 5, thermal imaging and YOLO for locating people in low-visibility conditions.", tag: "Robotics" },
    { title: "Retrieval-Augmented Generation", detail: "Grounding model answers in a retrievable document index.", tag: "Generative AI" },
    { title: "AI Chatbots", detail: "Conversational interfaces wired to domain data and tools.", tag: "NLP" },
    { title: "n8n Workflow Automation", detail: "Event-driven automations connecting models, APIs and everyday tools.", tag: "Automation" },
    { title: "AI-Powered Website Solutions", detail: "Integrating model endpoints into production web builds.", tag: "Web + AI" },
    { title: "Intelligent Automation Apps", detail: "Small agentic tools that remove repetitive manual steps.", tag: "Agents" }
  ],

  achievements: [
    {
      year: "2025",
      title: "NeoHacks GIKI Edition",
      org: "Hackathon",
      detail: "Team Bits Buddies — built a multimodal AI platform for cancer research using multi-omics data.",
      kind: "Hackathon participation"
    },
    {
      year: "2024",
      title: "GDG AI/ML Bootcamp",
      org: "Google Developer Groups",
      detail: "Practical exposure to artificial intelligence and machine learning workflows.",
      kind: "Bootcamp"
    },
    {
      year: "2024",
      title: "Microsoft Copilot Student Session",
      org: "Hosted by Ossama Mehmood, Microsoft Learn Student Ambassador",
      detail: "Microsoft learning event covering Copilot and student AI tooling.",
      kind: "Event"
    },
    {
      year: "2023",
      title: "1st Position — Computer Science",
      org: "FSc, Mardan Board",
      detail: "Ranked first in Computer Science at Mardan Board in the FSc examinations.",
      kind: "Academic achievement",
      featured: true
    },
    {
      year: "2023",
      title: "IDM Pakistan Web Development Course",
      org: "IDM Pakistan",
      detail: "Structured web development training covering front-end fundamentals.",
      kind: "Course"
    }
  ],

  interests: [
    "Artificial Intelligence", "Machine Learning", "Deep Learning", "Neural Networks",
    "Computer Vision", "Natural Language Processing", "Generative AI", "Multimodal AI",
    "AI Agents", "Intelligent Automation", "Robotics", "AI Security",
    "Federated Learning", "Blockchain Integration", "3D Visualisation", "Software Engineering"
  ],

  goals: [
    { title: "Become a skilled AI engineer", detail: "Move from coursework and prototypes into systems that hold up in production." },
    { title: "Ship real computer vision systems", detail: "Take the CV work beyond notebooks — deployed, measured, used." },
    { title: "Deepen ML & deep learning practice", detail: "Stronger theory, better experiments, disciplined evaluation." },
    { title: "Explore generative AI & NLP", detail: "Retrieval, grounding and multimodal interfaces as applied craft." },
    { title: "Strengthen Python & backend engineering", detail: "APIs, services and infrastructure that make models usable." },
    { title: "Earn AI/ML internships & research roles", detail: "Learn inside a team that ships intelligent systems." }
  ],

  roles: [
    "AI Engineer", "Machine Learning Engineer", "Deep Learning Engineer",
    "Computer Vision Engineer", "NLP Engineer", "Generative AI Developer",
    "AI Solutions Developer", "Python Backend Developer", "AI R&D Engineer"
  ]
};
