/**
 * Featured Projects Showcase Configuration for Youssef Hany
 * 
 * All projects are authentic works by Youssef Hany with verified screenshots,
 * real features, and verified technical stacks.
 */

export const projectsData = [
  {
    id: "hirehub",
    title: "HireHub",
    subtitle: "Collaborative Job Marketplace Platform",
    badge: "DEPI Team Project",
    teamNote: "Collaborative DEPI React Project • Developed Home Page & Job Discovery Interface",
    description: "A collaborative job marketplace platform designed to connect students, fresh graduates, professionals, and employers. Developed as part of the Digital Egypt Pioneers Initiative (DEPI) React training program, featuring job discovery, multi-filter search, featured listings, and a responsive UI.",
    technologies: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Component Architecture", "Team Collaboration"],
    liveUrl: "https://github.com/YousefMohsen10/Depi-Project-HireHub",
    githubUrl: "https://github.com/YousefMohsen10/Depi-Project-HireHub/tree/Home-Page",
    featured: true,
    mainImage: "/projects/hirehub-main.png",
    screenshots: [
      {
        url: "/projects/hirehub-main.png",
        title: "HireHub Homepage & Search Engine",
        caption: "Comprehensive homepage interface featuring search by job title, location, and category, verified statistical counters, and popular industry sectors."
      },
      {
        url: "/projects/hirehub-alt.png",
        title: "HireHub Alternative Design View",
        caption: "Alternative layout showcasing featured opportunities, applicant workflows, company hiring cards, and modern CTA banners."
      }
    ],
    features: [
      "Job discovery and intuitive search by title, category, and location",
      "Dynamic job categories and employment type filters (Full-time, Remote, Hybrid)",
      "Featured job cards with salary ranges, company logos, and quick apply",
      "Top hiring companies showcase and multi-step application workflow",
      "Fully responsive interface optimized for mobile, tablet, and desktop screens"
    ]
  },
  {
    id: "yoro-movies",
    title: "YORO Movies",
    subtitle: "Movie Discovery & Streaming Explorer",
    badge: "React Web App",
    teamNote: "Independent React Application",
    description: "A modern movie discovery and browsing application built with React. Features API-based movie data fetching, dynamic React components, genre filtering, real-time title search, and a persistent Favorites collection.",
    technologies: ["React.js", "JavaScript (ES6+)", "REST APIs", "Modern CSS", "State Management", "Responsive UI"],
    liveUrl: "https://github.com/Youssef14Hany",
    githubUrl: "https://github.com/Youssef14Hany",
    featured: true,
    mainImage: "/projects/yoro-movies-hero.png",
    screenshots: [
      {
        url: "/projects/yoro-movies-hero.png",
        title: "YORO Movies Landing Experience",
        caption: "Minimalist dark-mode landing hero with fast navigation and purple ambient branding."
      },
      {
        url: "/projects/yoro-movies-catalog.png",
        title: "Movie Catalog & Real-Time Filter",
        caption: "Interactive movie grid with real-time title search, genre tags (Sci-Fi, Action, Musical, Thriller), and favorite toggling."
      },
      {
        url: "/projects/yoro-movies-fav.png",
        title: "Favorites Collection Manager",
        caption: "Custom user collection view with persistent favorites and quick removal actions."
      }
    ],
    features: [
      "Browse curated movies dynamically loaded via API endpoints",
      "Instant search by movie title with fluid component re-rendering",
      "Genre classification tags (Sci-Fi, Action, Musical, Thriller, Drama)",
      "Add and manage favorite movies with real-time UI state updates",
      "Sleek dark-mode aesthetic with fluid responsive grid layout"
    ]
  },
  {
    id: "university-schedule",
    title: "University Schedule Website",
    nativeName: "بوصلة الجداول",
    subtitle: "Academic Timetable & Lecture Navigator",
    badge: "Student Utility Platform",
    teamNote: "Independent Project for Modern Academy CS Students",
    description: "A comprehensive university scheduling web application built with vanilla HTML, CSS, and JavaScript. Designed specifically for Modern Academy computer science students to organize academic timetables across all 4 academic years and find alternative lecture times for conflicting subjects.",
    technologies: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation", "Data Filtering", "Responsive Design"],
    liveUrl: "/projects/university-schedule.html",
    githubUrl: "https://github.com/Youssef14Hany",
    hasInternalLivePreview: true,
    featured: true,
    mainImage: "/projects/university-schedule-preview.png",
    customMockup: {
      title: "بوصلة الجداول",
      term: "الترم الأول — كل السنين، كل المواد، كل الكلاسات",
      author: "made by Youssef Hany",
      years: ["السنة الأولى", "السنة التانية", "السنة التالتة", "السنة الرابعة"],
      sampleSubjects: ["Web Programming", "Data Structure", "Operating Systems", "Compilers", "System Analysis"]
    },
    screenshots: [
      {
        url: "/projects/university-schedule.html",
        title: "Interactive Schedule Web App",
        caption: "Live web application featuring subject search, class group schedules, alternative timings, and Dark/Light mode."
      }
    ],
    features: [
      "Organized schedules covering all 4 academic years at Modern Academy",
      "Dual search modes: Subject search and full Class/Group schedule view",
      "Detailed session breakdowns: lectures (L), sections (Sec), and labs with instructor names",
      "Alternative timing finder allowing students to resolve schedule clashes seamlessly",
      "Bilingual interface, dark/light theme switch, and lightweight zero-dependency architecture"
    ]
  },
  {
    id: "job-finder",
    title: "Job Finder",
    subtitle: "Employment Opportunities Discovery Portal",
    badge: "Web Application",
    teamNote: "Frontend Job Discovery Interface",
    description: "A clean, modern job search portal designed to help users find relevant employment opportunities with personalized matches, quick multi-step application links, and organized career resources.",
    technologies: ["JavaScript", "React", "HTML5", "CSS3", "UI/UX Architecture"],
    liveUrl: "https://github.com/Youssef14Hany",
    githubUrl: "https://github.com/Youssef14Hany",
    featured: false,
    mainImage: "/projects/jobfinder-main.png",
    screenshots: [
      {
        url: "/projects/jobfinder-main.png",
        title: "JobFinder Home & Search Portal",
        caption: "Clean white interface with intuitive job search CTA, personalized matching highlights, and career resources."
      }
    ],
    features: [
      "Clean hero section with fast exploration CTA",
      "Personalized job matching highlights tailored to user interests",
      "Dedicated sections for applications tracking and career resources",
      "Lightweight, accessible UI designed for fast loading times"
    ]
  },
  {
    id: "godocs-project",
    title: "GoDocs Documentation Platform",
    subtitle: "Responsive Developer Knowledge Base Theme",
    badge: "Bootstrap UI Project",
    teamNote: "Frontend Documentation Implementation",
    description: "A clean, responsive technical documentation and knowledge-base platform crafted with semantic HTML5, responsive CSS3, and Bootstrap components.",
    technologies: ["Bootstrap", "HTML5", "CSS3", "JavaScript", "Responsive Design"],
    liveUrl: "https://github.com/Youssef14Hany",
    githubUrl: "https://github.com/Youssef14Hany",
    featured: false,
    mainImage: "/projects/godocs-main.png",
    screenshots: [
      {
        url: "/projects/godocs-main.png",
        title: "GoDocs Knowledge Base & FAQ",
        caption: "Clean 3-column topic browser, searchable documentation header, and FAQ accordions."
      }
    ],
    features: [
      "Topic categorization cards for structured documentation navigation",
      "Search bar integration and accessible FAQs section",
      "Fully responsive layout built with Bootstrap grid principles"
    ]
  }
];
