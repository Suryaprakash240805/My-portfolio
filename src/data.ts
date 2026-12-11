import {
  StatItem,
  EducationItem,
  SkillItem,
  ProjectItem,
  ExperienceItem,
  CertificationItem,
  AchievementItem
} from './types';
// @ts-ignore
import avatarImage from './assets/images/my pic.jpeg';
// @ts-ignore
import phishshieldImage from './assets/images/phishshield-cover.jpg';

export const PERSONAL_INFO = {
  name: "Surya Prakash",
  handle: "Surya Prakash",
  title: "AI/ML Engineer | Full Stack Developer | Software Engineer",
  avatarUrl: avatarImage,
  email: "suryaprakash240805@gmail.com",
  phone: "+91 8088392824",
  location: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/surya-prakash-5b8a75326/",
  github: "https://github.com/Suryaprakash240805",
  twitter: "https://twitter.com/suryaprakash24",
  summary: "Highly disciplined B.Tech CSE (AIML) scholar at Alliance University with a research-oriented mindset. Specializing in Deep Learning, Large Language Models, Geospatial Intelligence, and modern Full-Stack architectures. Committed to continuous learning, maintaining daily schedules, and engineering high-impact scalable systems.",
  objective: "Seeking to design robust, containerized full-stack platforms and optimize deep learning algorithms in low-data constraints, leveraging structured computer science paradigms to build high-performance cloud intelligence."
};

export const STATISTICS: StatItem[] = [
  {
    id: "cgpa",
    value: "8.2",
    label: "Cumulative CGPA",
    description: "Alliance University Computer Science & Engineering (AIML)."
  },
  {
    id: "projects",
    value: "4 Advanced",
    label: "Specialized Projects",
    description: "End-to-end full-stack AI, ML security, LLM fine-tuning, and geo-data intelligence implementations."
  },
  {
    id: "dsa",
    value: "Active",
    label: "Problem Solving",
    description: "Continuous practice of algorithmic optimization paradigms and data structures."
  },
  {
    id: "discipline",
    value: "100%",
    label: "Daily Routine",
    description: "Disciplined personal routine structured around an optimal timetable and fast skill absorption."
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Alliance University",
    degree: "B.Tech in Computer Science and Engineering (AIML)",
    field: "Artificial Intelligence, Deep Learning & Systems Engineering",
    duration: "2023 - Present",
    grade: "CGPA: 8.2",
    achievements: [
      "Specializing in Artificial Intelligence and Machine Learning paradigms.",
      "Pursuing deep study of algorithm design, computer systems, and distributed structures."
    ]
  },
  {
    id: "edu-2",
    institution: "State Board of Education",
    degree: "Class XII (State Board)",
    field: "Physics, Chemistry, Mathematics & Computer Science",
    duration: "2021 - 2023",
    grade: "Score: 84.7%",
    achievements: [
      "Secured 84.7% with exceptional grades in Mathematics and Computer Science.",
      "Established strong foundation in systematic logic and analytical problem solving."
    ]
  }
];

export const SKILLS: SkillItem[] = [
  // Programming Languages
  { name: "Python", level: 95, category: "languages" },
  { name: "C", level: 85, category: "languages" },
  { name: "C++", level: 90, category: "languages" },

  // Core Computer Science
  { name: "Data Structures & Algorithms", level: 95, category: "core-cs" },
  { name: "OOP", level: 92, category: "core-cs" },
  { name: "DBMS", level: 88, category: "core-cs" },
  { name: "Operating Systems", level: 85, category: "core-cs" },

  // AI / ML Core
  { name: "Machine Learning", level: 94, category: "ai-ml-core" },
  { name: "Deep Learning", level: 92, category: "ai-ml-core" },
  { name: "Data Analysis", level: 90, category: "ai-ml-core" },
  { name: "Visualization", level: 88, category: "ai-ml-core" },

  // Tools & Frameworks
  { name: "PyTorch", level: 92, category: "tools-frameworks" },
  { name: "TensorFlow", level: 88, category: "tools-frameworks" },
  { name: "Keras", level: 85, category: "tools-frameworks" },
  { name: "Hugging Face", level: 60, category: "tools-frameworks" },
  { name: "NumPy", level: 95, category: "tools-frameworks" },
  { name: "Pandas", level: 94, category: "tools-frameworks" },
  { name: "Git", level: 90, category: "tools-frameworks" },
  { name: "Github", level: 90, category: "tools-frameworks" },
  { name: "API Integration", level: 85, category: "tools-frameworks" }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-4",
    title: "PhishShield — AI Phishing Website Detection & Risk Assessment",
    description: "Built an offline machine learning system that detects phishing URLs using 15 lexical features, 0–100 risk scoring, and SHAP explainability inside an interactive Streamlit web app.",
    longDescription: "Engineered an end-to-end, strictly offline phishing URL detection pipeline trained on 11,429 deduplicated URLs without live network, DNS, or WHOIS calls. Compared Logistic Regression, Decision Tree, Random Forest, and XGBoost via 5-fold stratified cross-validation, selecting a tuned Random Forest classifier (ROC-AUC 0.9242, 88.63% phishing recall at threshold 0.40) paired with SHAP TreeExplainer plain-English risk attribution and a WebGL-enhanced Streamlit dashboard.",
    category: "ai",
    technologies: ["Python", "Scikit-learn", "XGBoost", "SHAP", "Streamlit", "Pandas", "Joblib", "tldextract"],
    imageUrl: phishshieldImage,
    githubUrl: "https://github.com/Suryaprakash240805/PhishShield---Mini-Project",
    achievements: [
      "Designed an offline lexical feature extraction engine (15 URL features) shared consistently across training, evaluation, unit tests, and live predictions with zero external network calls.",
      "Benchmarked 4 ML models across 9-feature and 15-feature suites using 5-fold stratified CV on 9,143 training URLs, achieving 0.9242 ROC-AUC and 88.63% phishing recall (threshold 0.40) on 2,286 held-out test URLs.",
      "Integrated SHAP TreeExplainer for global feature importance and per-URL plain-English risk factor attribution alongside a 0–100 risk scoring band.",
      "Built a multi-page dark-mode Streamlit web application featuring a real-time URL Scanner, Model Performance charts, SHAP Explainability views, and Scan History tracking."
    ]
  },
  {
    id: "proj-1",
    title: "AI-Driven Predictive Urban Planner with Expert Validation",
    description: "Developed a full-stack AI-powered urban planning platform to support infrastructure planning for Tier-2 and Tier-3 cities.",
    longDescription: "Built an interactive web application that allows users to select land parcels using Leaflet.js with OpenStreetMap and submit geospatial information for analysis. Developed a MySQL database to manage users, land records, project data, and planning recommendations. Implemented a Human-in-the-Loop (HITL) validation framework for experts.",
    category: "ai",
    technologies: ["React", "FastAPI", "OpenStreetMap", "Shapely", "Leaflet", "MySQL", "Sentinel-2"],
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Suryaprakash240805/AI-Driven-Predictive-Urban-Planner-with-Expert-Validation",
    achievements: [
      "Developed a full-stack AI-powered urban planning platform to support infrastructure planning for Tier-2 and Tier-3 cities.",
      "Built an interactive web application that allows users to select land parcels using Leaflet.js with OpenStreetMap and submit geospatial information for analysis.",
      "Developed a MySQL database to manage users, land records, project data, and planning recommendations.",
      "Implemented a Human-in-the-Loop (HITL) validation framework, allowing civil engineers, urban planners, and domain experts to review, and validate recommendations before implementation."
    ]
  },
  {
    id: "proj-2",
    title: "Low-Data Transfer Learning Model for Informal Settlements",
    description: "Built a transfer learning model for settlement detection using satellite imagery.",
    longDescription: "Built a transfer learning model for settlement detection using satellite imagery. Optimized performance for low-data environments with sparse IoT infrastructure, and leveraged publicly available datasets for scalable deployment.",
    category: "deep-learning",
    technologies: ["Python", "PyTorch", "Satellite Data"],
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Suryaprakash240805/NND-sem6",
    achievements: [
      "Built a transfer learning model for settlement detection using satellite imagery",
      "Optimized performance for low-data environments with sparse IoT infrastructure",
      "Leveraged publicly available datasets for scalable deployment"
    ]
  },
  {
    id: "proj-3",
    title: "AI Powered Career Mentor and Resume Intelligence Platform",
    description: "Led a multidisciplinary team during a Microsoft-partnered hackathon to develop a full-stack AI-powered career guidance platform.",
    longDescription: "Designed an intelligent system that analyzes students' GitHub profiles and resumes to evaluate technical skills, project quality, coding activity, and overall career readiness. Integrated the Groq API to generate personalized recommendations based on the student's preferred job roles.",
    category: "ai",
    technologies: ["Python", "React.js", "FastAPI", "Groq API", "Github API", "Resume Parsing", "MySQL"],
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Suryaprakash240805/AI-Powered-Career-Mentor-and-Resume-Intelligence-Platform",
    achievements: [
      "Led a multidisciplinary team during a Microsoft-partnered hackathon at Alliance University to develop a full-stack AI-powered career guidance platform.",
      "Designed an intelligent system that analyzes students' GitHub profiles and resumes to evaluate technical skills, project quality, coding activity, and overall career readiness.",
      "Integrated the Groq API to generate personalized recommendations based on the student's preferred job roles."
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-1",
    name: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    date: "Issued 2024",
    verificationUrl: "https://learn.microsoft.com/en-us/users/suryaprakashr-5468/credentials/2cd4d1258ac17c0c",
    credentialId: "AI-900 Certificate"
  },
  {
    id: "cert-2",
    name: "Introduction to Machine Learning",
    issuer: "NPTEL",
    date: "Issued 2024",
    verificationUrl: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs149/Course/NPTEL25CS149S13210016709185611.pdf",
    credentialId: "NPTEL Certificate"
  },
  {
    id: "cert-3",
    name: "Ordered Data Structures",
    issuer: "Coursera",
    date: "Issued 2024",
    verificationUrl: "https://www.coursera.org/account/accomplishments/verify/XVQTJMNC93CH?utm_source=mobile&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    credentialId: "Coursera Certificate"
  },
  {
    id: "cert-4",
    name: "AI Foundations Associate",
    issuer: "Oracle",
    date: "Issued 2024",
    verificationUrl: "https://education.oracle.com",
    credentialId: "Oracle Certificate"
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Hackathon Team Lead",
    organizer: "Microsoft-Partnered Hackathon",
    year: "2026",
    description: "Team Lead for a Microsoft-partnered hackathon at Alliance University. Built an AI-powered career mentoring platform to bridge the mentorship gap for students in Tier-2 and Tier-3 cities.",
    metric: "Mentor Platform"
  },
  {
    id: "ach-2",
    title: "AI Urban Planning Innovator",
    organizer: "AI & Geospatial Research",
    year: "2026",
    description: "Developed an AI-powered Urban Planning platform featuring a Human-in-the-Loop validation framework for reliable infrastructure planning in Tier-2 and Tier-3 cities.",
    metric: "Urban Planner"
  },
  {
    id: "ach-3",
    title: "Version Control Specialist",
    organizer: "Open Source Collaboration",
    year: "Continuous",
    description: "Utilized Git and GitHub for version control, collaborative development, code management, and project documentation across all software and AI/ML projects.",
    metric: "Collaboration"
  }
];
