import { Github, Linkedin, Mail, Phone } from "lucide-react";

export const resumeData = {
    personalInfo: {
        name: "Yashas Raj U",
        title: "CSE (AI & ML) Student",
        email: "yashasraj155@gmail.com",
        phone: "+91 9353533010",
        summary:
            "Artificial Intelligence & Machine Learning student pursuing a Bachelor's in CSE (AI & ML) with hands-on experience in building data-driven solutions such as image recognition systems, sentiment analysis, and predictive modelling. Adept at applying machine learning techniques to real-world problems, with proven leadership and community-building experience.",
        socials: [
            {
                name: "LinkedIn",
                url: "https://linkedin.com", // Placeholder, user can update
                icon: Linkedin,
            },
            {
                name: "GitHub",
                url: "https://github.com", // Placeholder, user can update
                icon: Github,
            },
            {
                name: "Email",
                url: "mailto:yashasraj155@gmail.com",
                icon: Mail,
            },
        ],
    },
    education: [
        {
            degree: "Bachelor of Engineering – Computer Science (AI & ML)",
            school: "Maharaja Institute of Technology Mysore",
            year: "2023 – Present",
        },
    ],
    projects: [
        {
            title: "Sentiment Analysis using NLP",
            tools: ["Python", "Scikit-learn", "NLTK", "Pandas"],
            year: "2025",
            description:
                "Built a text classification model to analyze sentiments from social media data with 85% accuracy.",
        },
        {
            title: "Fire Alert Notification System using ESP8266",
            tools: [],
            year: "2025",
            description:
                "Designed and presented an embedded IoT-based fire detection and alert system using ESP8266, showcased at AITRONIX 2025 under the theme 'Dive Into Embedded Intelligence'.",
        },
    ],
    skills: {
        programming: ["Python", "C++ (Oops)", "C (DSA)", "Basics of Java"],
        ml_ai: [
            "TensorFlow",
            "Scikit-learn",
            "NLP",
            "Basics of Deep Learning",
            "Data Science",
            "Computer Vision",
        ],
        databases_tools: [
            "SQL",
            "MongoDB",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "Data Visualization",
        ],
        version_control: ["Git", "GitHub"],
        frontend: ["HTML", "CSS", "React.js", "Three.js", "Tailwind CSS"],
        backend: ["FastAPI", "Django"],
        soft_skills: ["Leadership", "Communication", "Team Collaboration"],
    },
};
