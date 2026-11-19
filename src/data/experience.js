/**
 * Experience, Education, Professional Training & Achievements
 * Exclusively for Youssef Hany Mohamed Hosny
 */

export const timelineCategories = [
  { id: "all", label: "All Milestones" },
  { id: "training", label: "Professional Training" },
  { id: "experience", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" }
];

export const experienceData = [
  // --- Professional Training: DEPI ---
  {
    id: "train-depi",
    category: "training",
    categoryLabel: "Government Initiative",
    title: "Software Development – React Front-End Web Developer",
    organization: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Egypt",
    period: "2024 – Present",
    description: "Intensive specialized training program sponsored by the Ministry of Communications and Information Technology (MCIT). Focused on production-grade frontend engineering, modern React.js paradigms, collaborative GitHub workflows, and developing scalable real-world web applications.",
    badge: "Specialized Track",
    highlights: [
      "Core training in modern React.js, component architecture, hooks, and state management",
      "Built 'HireHub' as a collaborative job marketplace project with team branching and Git code reviews",
      "Hands-on practice in responsive web development, REST API consumption, and clean code principles"
    ]
  },

  // --- Work Experience: Orange Egypt ---
  {
    id: "exp-orange",
    category: "experience",
    categoryLabel: "Work Experience",
    title: "Customer Support Operations Specialist",
    organization: "Orange Egypt (Through Raya)",
    location: "Cairo, Egypt",
    period: "Professional Experience",
    description: "Handled customer operations and high-value customer accounts within a fast-paced telecommunications environment. Developed strong operational discipline, cross-team communication, and analytical problem-solving under strict SLAs and KPIs.",
    badge: "Operations",
    highlights: [
      "Customer communication & active problem-solving to resolve complex technical and account inquiries",
      "Consistently achieved performance targets, quality metrics, and strict SLA KPIs",
      "Proven time management and resilience delivering quality resolutions under high-volume pressure",
      "Handled high-value customer accounts with professionalism, empathy, and attention to detail",
      "Collaborated smoothly with internal cross-functional teams to escalate and resolve customer issues"
    ]
  },

  // --- Professional Training: RAY Company ---
  {
    id: "train-ray",
    category: "training",
    categoryLabel: "Technical Training",
    title: "React Front-End Development Training",
    organization: "RAY Company – Dokki",
    location: "Giza, Egypt",
    period: "Professional Training",
    description: "Focused training covering core and advanced React development, building modular UI components, integrating dynamic REST APIs, and implementing responsive layouts.",
    badge: "React Focus",
    highlights: [
      "Component lifecycle, React hooks (useState, useEffect, useMemo), and state architecture",
      "API data handling, asynchronous requests, and error boundary patterns",
      "CSS layout techniques, Flexbox/Grid systems, and mobile-first responsive design"
    ]
  },

  // --- Professional Training: Rowad Raqamia ---
  {
    id: "train-rowad",
    category: "training",
    categoryLabel: "Digital Skills & Freelancing",
    title: "Digital Skills and Freelancing Program",
    organization: "Rowad Raqamia (Digital Pioneers)",
    location: "Egypt",
    period: "Professional Program",
    description: "Comprehensive program focused on building technical freelancing competencies, project scoping, client communication, milestone tracking, and professional digital delivery.",
    badge: "Career Skills",
    highlights: [
      "Effective client communication, project delivery timelines, and proposal structuring",
      "Professional time management, remote development workflows, and agile self-management",
      "Delivering quality frontend web deliverables adhering to international standards"
    ]
  },

  // --- Certifications: GDG on Campus ---
  {
    id: "cert-gdg",
    category: "certifications",
    categoryLabel: "Verified Certificate",
    title: "Web Development Program Certificate",
    organization: "Google Developer Groups on Campus – Modern Academy",
    location: "Modern Academy, Cairo",
    period: "2026",
    certificateId: "MACS-GDG26-EYAD-B8D4O7",
    certificateImage: "/certificates/gdg-certificate.png",
    description: "Successfully completed the comprehensive Web Development program covering modern web engineering fundamentals, backend concepts, and web mapping.",
    badge: "Google Developer Group",
    highlights: [
      "Topics Covered: Semantic HTML5, CSS3, Modern JavaScript (ES6+)",
      "Introduction to Backend Development & Server-Side concepts",
      "Web Mapping and Core Web Architecture concepts",
      "Officially verified by GDG on Campus Chapter Leadership (ID: MACS-GDG26-EYAD-B8D4O7)"
    ]
  },

  // --- Education: Modern Academy ---
  {
    id: "edu-modern",
    category: "education",
    categoryLabel: "Higher Education",
    title: "B.Sc. in Computer Science",
    organization: "Modern Academy – Faculty of Computers and Information",
    location: "Cairo, Egypt",
    period: "September 2024 – 2028",
    description: "Undergraduate degree focusing on core computer science foundations, algorithms, data structures, software engineering, and web technologies.",
    badge: "Undergraduate",
    highlights: [
      "Foundational coursework: Algorithms, Data Structures, OOP, Database Systems, Web Programming",
      "Actively applying computer science theory to practical web tools and student utilities",
      "Creator of 'University Schedule Website' (بوصلة الجداول) serving Modern Academy students"
    ]
  }
];
