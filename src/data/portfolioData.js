// ============================================================
// portfolioData.js: Centralized configuration for Mayur Patil's Portfolio
// All external links, personal info, and content in one place.
// Built from Mayur's resume + GitHub (github.com/mayur212626).
// ============================================================

export const personalInfo = {
  name: "Mayur Patil",
  firstName: "Mayur",
  brandName: "Mayur Patil",
  title: "Data Scientist & ML Engineer",
  location: "Falls Church, VA",
  phone: "+1 (571) 251-6813",
  emails: {
    primary: "mayurpatil4001@gmail.com",
    secondary: "mayurpatil4001@gmail.com",
  },
  summary:
    "M.S. Data Science student at GWU building large-scale ML and data systems, from 500K-record PySpark pipelines to clinical ML models with full governance and live API deployment. Published researcher exploring opportunities in data science and ML engineering.",
  resumeUrl: "/Mayur_Patil_Resume.pdf", // drop resume PDF into /public with this name
};

export const socialLinks = {
  github: "https://github.com/mayur212626",
  linkedin: "https://linkedin.com/in/mayurpatil26",
  instagram: "https://instagram.com/data.mind.hq",
};

export const heroContent = {
  greeting: "Hi, I'm Mayur Patil",
  titleHighlight: "Data Scientist & ML Engineer",
  subtitle:
    "I build end-to-end ML systems: big-data pipelines, deep learning models, and governed, production-ready deployments.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:mayurpatil4001@gmail.com?subject=Opportunity: Portfolio&body=Hi Mayur,%0D%0A%0D%0AI came across your portfolio and would like to connect.%0D%0A%0D%0ABest regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Mayur_Patil_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Mayur Patil</span>, a Data Scientist and ML Engineer pursuing an M.S. in Data Science at the George Washington University. I build large-scale ML and data systems end to end, from PySpark pipelines and deep learning models to governed, production-ready APIs.`,
  techStack: ["Python", "PyTorch", "PySpark"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "How I turn data into deployed intelligence",
  description:
    "A rigorous, end-to-end approach, from raw data to governed, production-ready ML systems.",
  cards: [
    {
      number: "01",
      title: "Frame",
      text: "Defining the problem, success metrics, and governance requirements before a single line of code.",
    },
    {
      number: "02",
      title: "Engineer",
      text: "Building scalable data pipelines with PySpark and Pandas: feature engineering, curation, and validation at scale.",
    },
    {
      number: "03",
      title: "Model",
      text: "Training and tuning ML/DL models (PyTorch, Scikit-learn, XGBoost) with rigorous experimentation and A/B testing.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Shipping governed, monitored services: FastAPI, Docker, MLflow, SHAP, and CI/CD for reproducible, audit-ready ML.",
    },
  ],
  endText: "Shipped & monitored!",
};

// Technical Skills: from resume
export const technicalSkills = {
  categories: [
    {
      title: "Languages",
      skills: [
        { name: "Python" },
        { name: "SQL" },
        { name: "R" },
        { name: "C++" },
        { name: "Bash" },
      ],
    },
    {
      title: "ML & Deep Learning",
      skills: [
        { name: "PyTorch" },
        { name: "TensorFlow" },
        { name: "Scikit-learn" },
        { name: "XGBoost" },
        { name: "LightGBM" },
        { name: "LSTM / CNN" },
        { name: "OpenCV" },
      ],
    },
    {
      title: "GenAI & LLMs",
      skills: [
        { name: "LangChain" },
        { name: "RAG" },
        { name: "Hugging Face Transformers" },
        { name: "LLM Agents" },
        { name: "Prompt Engineering" },
        { name: "Vector DBs (FAISS / Chroma)" },
        { name: "OpenAI / Anthropic APIs" },
      ],
    },
    {
      title: "Data Engineering",
      skills: [
        { name: "PySpark / Spark" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Hadoop" },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "MongoDB" },
      ],
    },
    {
      title: "Cloud & MLOps",
      skills: [
        { name: "AWS SageMaker" },
        { name: "AWS EC2 / S3" },
        { name: "GCP Vertex AI" },
        { name: "Docker" },
        { name: "MLflow" },
        { name: "Git" },
        { name: "CI/CD" },
      ],
    },
    {
      title: "Data Viz & Apps",
      skills: [
        { name: "Streamlit" },
        { name: "FastAPI" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Plotly" },
      ],
    },
    {
      title: "Statistics & Methods",
      skills: [
        { name: "Statistics" },
        { name: "Hypothesis Testing" },
        { name: "Experimental Design" },
        { name: "A/B Testing" },
        { name: "Bayesian Modeling" },
        { name: "Monte Carlo" },
        { name: "Time Series" },
        { name: "NLP" },
        { name: "Feature Engineering" },
        { name: "Model Governance" },
        { name: "Bias & Fairness" },
        { name: "SHAP / Explainability" },
      ],
    },
  ],
};

// Repurposed "Content Creation" section → CORE STRENGTHS (4 pillars)
export const contentCreation = {
  badge: "What I Bring",
  heading: "Core Strengths",
  description:
    "The pillars behind my work: scalable data systems, rigorous modeling, and production-grade, governed ML.",
  categories: [
    {
      title: "End-to-End ML Systems",
      description:
        "From data to deployed API: training deep learning and ensemble models, then shipping them as live, monitored services.",
      stats: "Explainability · Live APIs",
      icon: "🧠",
    },
    {
      title: "Big Data Engineering",
      description:
        "PySpark and Spark pipelines with behavioral feature engineering, windowing, and partitioned Parquet output at scale.",
      stats: "500K+ records processed",
      icon: "⚙️",
    },
    {
      title: "MLOps & Governance",
      description:
        "MLflow tracking, SHAP explainability, drift detection, bias audits, and CI/CD for reproducible, audit-ready ML.",
      stats: "Governed & reproducible",
      icon: "🛡️",
    },
    {
      title: "Applied Research",
      description:
        "Multi-agent LLM systems, NLP, and Bayesian modeling, plus two published research papers.",
      stats: "2 Publications",
      icon: "🔬",
    },
  ],
};

// Repurposed "Leadership" section → PUBLICATIONS (timeline layout)
export const leadershipList = [
  {
    title: "Data Security Management",
    description:
      "Published in the International Journal of Innovative Research in Engineering and Multidisciplinary Physical Sciences (IJIRMPS).",
    role: "IJIRMPS · Sep 2024",
    badge: "Publication",
    link: "https://www.ijirmps.org/research-paper.php?id=231231",
  },
  {
    title: "Gesture Recognition Using Virtual Mouse",
    description:
      "Published in the International Journal of Innovative Research in Engineering and Multidisciplinary Physical Sciences (IJIRMPS).",
    role: "IJIRMPS · Aug 2024",
    badge: "Publication",
    link: "https://www.ijirmps.org/research-paper.php?id=230945",
  },
  {
    title: "When Do Diffusion-Generated Images Help Few-Shot Image Classifiers?",
    description:
      "A controlled benchmark of diffusion- and GAN-generated training data against standard augmentations for few-shot image classification. Submitted to the International Journal of Computer Vision; not yet peer reviewed.",
    role: "IJCV · Submitted Dec 2026",
    badge: "Preprint",
    link: "https://github.com/mayur212626/fall-2026-group7",
  },
];

// Work Experience: from resume
export const internshipsList = [
  {
    organization: "Academor",
    role: "Cybersecurity Engineer Intern",
    duration: "Nov 2023 to Dec 2023 · Bengaluru, India",
    skills: ["Python Automation", "Observability", "Data Integrity", "Compliance"],
    tech: ["Python", "Monitoring Dashboards", "Alerting", "SQL"],
  },
];

// Soft Skills
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking large-scale data problems into clean, logical, modular pipelines." },
  { name: "Rigor", icon: "📐", desc: "Governance, reproducibility, and audit-ready documentation baked into every project." },
  { name: "Communication", icon: "💬", desc: "Translating complex ML results into clear, actionable insight for stakeholders." },
  { name: "Research Mindset", icon: "🔬", desc: "Published researcher: hypothesis-driven, evidence-first, always validating." },
  { name: "Ownership", icon: "🚀", desc: "Driving projects end to end, from raw data to a deployed, monitored service." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks, cloud stacks, and problem domains." },
  { name: "Collaboration", icon: "🤝", desc: "Working across engineering teams to prioritize and ship remediation." },
  { name: "Time Management", icon: "⏰", desc: "Balancing graduate coursework, research, and multiple ML projects." },
];

export const projects = [
  {
    "id": "synth-aug-bench",
    "number": "01",
    "badge": "🚀 Flagship capstone",
    "title": "SynthAug-Bench: When Do Diffusion-Generated Images Help Few-Shot Image Classifiers?",
    "description": "Test whether images from Stable Diffusion, LoRA, img2img and a GAN help classifiers trained on only a few real photos per class, measured against six standard augmentations with the same training budget and paired seeds for every run.",
    "techTags": [
      "PyTorch",
      "Stable Diffusion",
      "LoRA",
      "AWS"
    ],
    "links": {
      "github": "https://github.com/mayur212626/fall-2026-group7",
      "demo": null
    },
    "isFlagship": true,
    "category": "Computer vision / Generative AI"
  },
  {
    "id": "anomaly-detection",
    "number": "02",
    "badge": "🚀 Flagship Project",
    "title": "Large-Scale Log Anomaly Detection",
    "description": "Detect unusual HTTP traffic with behavioral features, an anomaly-detection ensemble, and drift monitoring. A separate FastAPI service serves Isolation Forest scores.",
    "techTags": [
      "PySpark",
      "Scikit-learn",
      "MLflow",
      "FastAPI"
    ],
    "links": {
      "github": "https://github.com/mayur212626/anomaly-detection",
      "demo": "#anomaly"
    },
    "isFlagship": true,
    "category": "Data engineering / anomaly detection",
    "proofLabel": "Synthetic dataset",
    "result": "500K log records",
    "resultContext": "Generated HTTP logs calibrated to NASA log statistics. The repository documents the dataset and evaluation approach.",
    "pipeline": [
      "HTTP logs → behavioral features",
      "Ensemble analysis → drift monitoring",
      "Isolation Forest → scoring API"
    ]
  },
  {
    "id": "clinical-lab-predictor",
    "number": "03",
    "badge": null,
    "title": "Clinical Lab Abnormality Predictor",
    "description": "Explore diabetes-risk modeling with data curation, Random Forest and PyTorch models, age-group fairness audits, and an explainable API.",
    "techTags": [
      "PyTorch",
      "Scikit-learn",
      "SHAP",
      "Docker"
    ],
    "links": {
      "github": "https://github.com/mayur212626/clinical-lab-predictor",
      "demo": "#demo"
    },
    "isFlagship": false,
    "category": "Applied ML / research prototype",
    "proofLabel": "End-to-end workflow",
    "result": "Train. Explain. Serve.",
    "resultContext": "Built on the Pima Indians Diabetes dataset. Research prototype; results do not establish clinical validity or generalize to all populations.",
    "pipeline": [
      "Lab values → curation & features",
      "Random Forest / PyTorch → evaluation",
      "SHAP explanations → FastAPI"
    ]
  },
  {
    "id": "signal-ai",
    "number": "04",
    "badge": null,
    "title": "SIGNAL: Sales Intelligence Layer",
    "description": "Turn B2B sales-call transcripts into themes, sentiment patterns, and prioritized recommendations through a sequential five-agent workflow.",
    "techTags": [
      "Python",
      "Multi-Agent LLM",
      "NLP",
      "Streamlit"
    ],
    "links": {
      "github": "https://github.com/mayur212626/signal-ai",
      "demo": null
    },
    "isFlagship": false,
    "category": "Language models / in development",
    "proofLabel": "Work in progress",
    "result": "5-agent pipeline",
    "resultContext": "The current repository documents six sample transcripts, a Streamlit dashboard, and PDF report generation.",
    "pipeline": [
      "Transcripts → structured call analysis",
      "Themes & sentiment → cross-call patterns",
      "Strategic recommendations → report"
    ]
  },
  {
    "id": "fifa-wc2026-predictor",
    "number": "05",
    "badge": null,
    "title": "World Cup Forecasting & Simulation",
    "description": "Model international football results with Dixon-Coles, simulate tournament progression with Monte Carlo, and explore Bayesian uncertainty. A Streamlit dashboard presents forecasts, backtests, and the final tournament story.",
    "techTags": [
      "Python",
      "Dixon-Coles",
      "Monte Carlo",
      "Streamlit"
    ],
    "links": {
      "github": "https://github.com/mayur212626/fifa-wc2026-predictor",
      "demo": "https://wc2026-title-race.onrender.com"
    },
    "isFlagship": false
  },
  {
    "id": "stock-lstm",
    "number": "06",
    "badge": null,
    "title": "Multi-Modal Stock Price Prediction (LSTM)",
    "description": "A stock-forecasting project combining technical indicators and financial-news sentiment with LSTM modeling on AWS SageMaker.",
    "techTags": [
      "PyTorch",
      "AWS SageMaker",
      "NLP",
      "PySpark",
      "LSTM"
    ],
    "links": {
      "github": null,
      "demo": null
    },
    "isFlagship": false
  },

  {
    "id": "ais-ship-prediction",
    "number": "07",
    "badge": null,
    "title": "Ship Type & Course Prediction (AIS)",
    "description": "A PySpark pipeline predicting vessel type and course-over-ground from 358K+ maritime AIS records: large-scale feature engineering and classification on distributed data.",
    "techTags": [
      "PySpark",
      "Machine Learning",
      "Big Data",
      "Classification"
    ],
    "links": {
      "github": "https://github.com/mayur212626/PREDICTION-OF-SHIP-TYPE-AND-COG-FROM-AIS-DATA-SET",
      "demo": null
    },
    "isFlagship": false
  }
];

// Repurposed "Certifications" section → KEY ACHIEVEMENTS (metric highlights)
export const certificates = {
  featured: [
    { name: "500K Synthetic Log Records", issuer: "Log Anomaly Detection", icon: "📈" },
    { name: "Clinical ML Research Prototype", issuer: "Clinical ML Model", icon: "🏥" },
    { name: "5-Agent LLM Pipeline", issuer: "SIGNAL: Multi-Agent LLM", icon: "🤖" },
    { name: "MAPE 7.19%", issuer: "Stock LSTM on AWS SageMaker", icon: "📊" },
    { name: "500K+ Records", issuer: "PySpark Data Pipeline", icon: "⚙️" },
    { name: "2 Published Papers", issuer: "IJIRMPS · 2024", icon: "🔬" },
    { name: "GenAI & Data Science Educator", issuer: "data.mind.hq · Daily Lessons", icon: "📚", link: "https://instagram.com/data.mind.hq" },
  ],
  viewAllUrl: "https://github.com/mayur212626",
};

// Education: from resume
export const education = {
  degree: "M.S. in Data Science",
  institution: "The George Washington University · Washington, DC",
  cgpa: "Expected Dec 2026",
  graduation: "2026",
  twelfth: "B.Tech Computer Science, D.Y. Patil University, Pune",
  tenth: "Graduated Jul 2024",
};

export const footerContent = {
  taglines: [
    "Data Science & ML Engineering",
    "Python · PyTorch · PySpark · AWS",
    "M.S. Data Science @ GWU",
  ],
  credential: "M.S. Data Science · GWU · 2026",
  location: "Based in Washington, DC. From Shahada, Maharashtra, India.",
  copyright: `© ${new Date().getFullYear()} Mayur Patil | Built with React`,
};

// EmailJS Configuration: for the working contact form.
// Sign up free at emailjs.com, then put your keys in a .env file (see .env.example).
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
