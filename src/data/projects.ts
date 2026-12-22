export type ProjectDemoType = "shangrila" | "aabha" | "edunexus" | "creativenexus";

export type ProjectCategory = "client" | "academic" | "in-progress";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  titleNormal: string;
  titleItalic: string;
  year: string;
  categoryLabel: string;
  homeMeta: string;
  categories: ProjectCategory[];
  shortSummary: string;
  cardSummary: string;
  heroSub: string;
  stackShort: string;
  stack: string[];
  meta: {
    type: string;
    status: string;
    role: string;
    stack: string;
  };
  bannerEyebrow: string;
  bannerHeading: string;
  bannerCopy: string;
  overviewHeadingStart: string;
  overviewHeadingEm: string;
  overviewParagraphs: string[];
  deliverablesSection: [string, string];
  deliverablesLeft: {
    title: string;
    items: string[];
  };
  deliverablesRight: {
    title: string;
    items: string[];
  };
  demoType: ProjectDemoType;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "shangri-la-globe-travels",
    number: "01",
    title: "Shangri-La Globe Travels",
    titleNormal: "Shangri-La Globe ",
    titleItalic: "Travels",
    year: "2025",
    categoryLabel: "Client · In Progress",
    homeMeta: "2025 · Client · In Progress",
    categories: ["client", "in-progress"],
    shortSummary:
      "Multi-page travel agency website with tour packages, services and galleries. Frontend and layouts by me, with AI-assisted help for the content panel and upload features.",
    cardSummary:
      "Multi-page travel agency website featuring tour packages, travel services, and destination galleries. Responsive frontend and layouts built by me, paired with AI-assisted content panel and upload features.",
    heroSub:
      "Multi-page travel agency website featuring curated tour packages, travel services, and destination galleries—built with responsive frontend layouts and AI-assisted PHP content management.",
    stackShort: "HTML · CSS · JS · PHP",
    stack: ["HTML", "CSS", "JavaScript", "PHP (AI-assisted)"],
    meta: {
      type: "Client Website",
      status: "2025 · In Progress",
      role: "Frontend & Layout Design",
      stack: "HTML · CSS · JS · PHP (AI-assisted)"
    },
    bannerEyebrow: "Project 01 · Travel Agency",
    bannerHeading: "Presenting tour packages clearly across desktop and mobile.",
    bannerCopy:
      "Designed to help travelers browse tour packages, compare travel services, and explore destination galleries without clutter—backed by an AI-assisted PHP panel for updating listings and uploading media.",
    overviewHeadingStart: "Structured pages for ",
    overviewHeadingEm: "packages, services & galleries",
    overviewParagraphs: [
      "Shangri-La Globe Travels needed a multi-page web presence where visitors can explore travel offerings, review available services, and browse destination photography seamlessly on phones and desktop screens.",
      "I handled the frontend architecture, page layouts, and responsive styling across the site using HTML, CSS, and JavaScript. For the dynamic content panel and image upload workflow, I used AI-assisted PHP development while learning how server-side forms and media uploads work in practice."
    ],
    deliverablesSection: ["Deliverables", "What was built"],
    deliverablesLeft: {
      title: "Frontend & User Experience",
      items: [
        "Multi-page navigation connecting home, tour packages, services, and galleries.",
        "Responsive card grids and mobile-friendly layouts tested across breakpoints.",
        "Interactive JavaScript UI components for gallery viewing and navigation."
      ]
    },
    deliverablesRight: {
      title: "Backend & Learnings",
      items: [
        "AI-assisted PHP content management panel for updating package info.",
        "File upload handling to add and manage gallery images without editing code.",
        "Hands-on understanding of how frontend templates connect to PHP endpoints."
      ]
    },
    demoType: "shangrila"
  },
  {
    slug: "aabha-group",
    number: "02",
    title: "Aabha Group Pvt. Ltd.",
    titleNormal: "Aabha Group ",
    titleItalic: "Pvt. Ltd.",
    year: "2025",
    categoryLabel: "Client · In Progress",
    homeMeta: "2025 · Client · In Progress",
    categories: ["client", "in-progress"],
    shortSummary:
      "Corporate site for media, advertising, IT hardware and consultancy divisions. Responsive layouts and interactive frontend components, with AI-assisted admin and uploads.",
    cardSummary:
      "Multi-division corporate website covering media, advertising, IT hardware, and consultancy services. Built with responsive section architectures, interactive UI components, and AI-assisted admin uploads.",
    heroSub:
      "Corporate website unifying media, advertising, IT hardware, and consultancy divisions with responsive layouts, interactive components, and AI-assisted PHP admin uploads.",
    stackShort: "HTML · CSS · JS · PHP",
    stack: ["HTML", "CSS", "JavaScript", "PHP (AI-assisted)"],
    meta: {
      type: "Client Website",
      status: "2025 · In Progress",
      role: "Frontend & Interactive UI",
      stack: "HTML · CSS · JS · PHP (AI-assisted)"
    },
    bannerEyebrow: "Project 02 · Corporate Multi-Division",
    bannerHeading: "One coherent brand system across four business divisions.",
    bannerCopy:
      "Organizing media, advertising, IT hardware, and consultancy services under a single clear navigation structure so corporate clients can inspect each division quickly.",
    overviewHeadingStart: "Clear structure for a ",
    overviewHeadingEm: "multi-sector company",
    overviewParagraphs: [
      "Aabha Group Pvt. Ltd. operates across four distinct areas: media, advertising, IT hardware, and consultancy. The primary design challenge was giving each division clear visibility without overwhelming first-time visitors.",
      "I built the responsive layouts and interactive frontend components using HTML, CSS, and JavaScript. Alongside the frontend work, AI-assisted PHP tools were used to support an admin area and file uploads while I studied how server-side content updates integrate with static templates."
    ],
    deliverablesSection: ["Deliverables", "What was built"],
    deliverablesLeft: {
      title: "Frontend & Layout Architecture",
      items: [
        "Dedicated division sections for media, advertising, IT hardware, and consultancy.",
        "Responsive layout patterns adapting cleanly from widescreen monitors to mobile phones.",
        "Interactive JavaScript UI controls for browsing corporate services and highlights."
      ]
    },
    deliverablesRight: {
      title: "Admin & Technical Growth",
      items: [
        "AI-assisted PHP admin panel enabling non-technical content updates.",
        "Upload workflow for corporate media assets and service visuals.",
        "Continued practice bridging frontend UI code with PHP server scripts."
      ]
    },
    demoType: "aabha"
  },
  {
    slug: "edunexus",
    number: "03",
    title: "EduNexus",
    titleNormal: "Edu",
    titleItalic: "Nexus",
    year: "Academic",
    categoryLabel: "Academic Build",
    homeMeta: "Academic · LMS",
    categories: ["academic"],
    shortSummary:
      "Academic learning management system with course browsing, enrollment, lessons and quizzes, plus role-based access. Built with AI assistance as a learning project.",
    cardSummary:
      "Academic learning management system supporting course discovery, student enrollment, structured lessons, quizzes, and role-based access control. Developed with AI assistance as a full-stack learning project.",
    heroSub:
      "Academic learning management system featuring course browsing, student enrollment, structured lessons, interactive quizzes, and role-based access control.",
    stackShort: "ASP.NET Core MVC · C# · SQLite",
    stack: ["ASP.NET Core MVC", "C#", "SQLite"],
    meta: {
      type: "Academic LMS Project",
      status: "BSc (Hons) IT Learning Build",
      role: "MVC Architecture · AI-assisted",
      stack: "ASP.NET Core MVC · C# · SQLite"
    },
    bannerEyebrow: "Project 03 · Learning Management System",
    bannerHeading: "Exploring full-stack MVC architecture with courses, lessons, and quizzes.",
    bannerCopy:
      "Built as an academic learning project with AI assistance to understand server-rendered MVC routing, relational data models in SQLite, and role-based permissions.",
    overviewHeadingStart: "Stepping beyond static UI into ",
    overviewHeadingEm: "databases & roles",
    overviewParagraphs: [
      "EduNexus was created as an academic project to practice building a complete learning management workflow rather than isolated UI screens. Learners can browse available courses, enroll, work through lessons, and complete quizzes.",
      "Using ASP.NET Core MVC, C#, and SQLite with AI assistance helped me see how controllers, models, views, and role-based access rules fit together in a full-stack web application."
    ],
    deliverablesSection: ["System Features", "Core Capabilities"],
    deliverablesLeft: {
      title: "Learning Workflow",
      items: [
        "Course browsing directory with structured course details.",
        "Student enrollment flow connecting users to course lessons.",
        "Lesson progression and quiz modules stored in SQLite."
      ]
    },
    deliverablesRight: {
      title: "Architecture & Access",
      items: [
        "Model-View-Controller separation using ASP.NET Core MVC and C#.",
        "Role-based access separating student and administrative views.",
        "Lightweight relational persistence powered by SQLite."
      ]
    },
    demoType: "edunexus"
  },
  {
    slug: "creative-nexus-club",
    number: "04",
    title: "Creative Nexus Club",
    titleNormal: "Creative Nexus ",
    titleItalic: "Club",
    year: "Academic",
    categoryLabel: "Academic Build",
    homeMeta: "Academic · Frontend",
    categories: ["academic"],
    shortSummary:
      "Multi-page website for discovering clubs, activities and creative experiences in Nepal, with interactive components and responsive layouts.",
    cardSummary:
      "Multi-page discovery website for exploring student clubs, events, and creative activities across Nepal, featuring clean navigation, interactive components, and mobile-first responsive layouts.",
    heroSub:
      "Multi-page discovery website designed to help users explore clubs, activities, and creative experiences across Nepal with responsive layouts and interactive frontend components.",
    stackShort: "HTML · CSS · JavaScript",
    stack: ["HTML", "CSS", "JavaScript"],
    meta: {
      type: "Academic Web Build",
      status: "Discovery & Community UI",
      role: "UI Design & Frontend",
      stack: "HTML · CSS · JavaScript"
    },
    bannerEyebrow: "Project 04 · Creative Discovery",
    bannerHeading: "Connecting people with clubs and creative activities in Nepal.",
    bannerCopy:
      "A pure frontend multi-page build focused on clean visual hierarchy, intuitive browsing across activity categories, and smooth responsive behavior on every screen size.",
    overviewHeadingStart: "Pure HTML, CSS, and JS ",
    overviewHeadingEm: "craftsmanship",
    overviewParagraphs: [
      "Creative Nexus Club was built as an academic frontend project centered on discovering student clubs, community workshops, and creative experiences in Nepal.",
      "Writing the entire site with core web technologies—semantic HTML, modular CSS, and vanilla JavaScript—reinforced strong fundamentals in layout spacing, responsive breakpoints, and interactive UI state without relying on heavy frameworks."
    ],
    deliverablesSection: ["Deliverables", "Highlights"],
    deliverablesLeft: {
      title: "Pages & Structure",
      items: [
        "Multi-page layout separating club listings, activities, and overview pages.",
        "Consistent header, navigation, and card patterns across all subpages.",
        "Responsive grids adapting cleanly from mobile viewports to desktop."
      ]
    },
    deliverablesRight: {
      title: "Interactive Craft",
      items: [
        "Vanilla JavaScript UI interactions for browsing activities smoothly.",
        "Readable typography and clear visual hierarchy for event discovery.",
        "Zero external framework dependencies—fast, lightweight page loads."
      ]
    },
    demoType: "creativenexus"
  }
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
