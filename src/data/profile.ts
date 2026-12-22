export const SITE_URL = "https://aryakhanal.com.np";

export interface StatItem {
  value: string;
  label: string;
}

export interface JourneyItem {
  period: string;
  aboutPeriod: string;
  title: string;
  description: string;
  aboutDescription: string;
  highlight: boolean;
}

export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillPanel {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
  links: { label: string; to: string }[];
  linksPrefix: string;
}

export const PROFILE = {
  name: "Arya Khanal",
  brand: "Arya Khanal®",
  role: "Frontend Developer",
  tagline:
    "I build clear, responsive interfaces for real businesses—and keep learning the systems behind them.",
  shortBio:
    "Frontend developer and BSc (Hons) IT student in Kathmandu, building responsive client websites while growing into full-stack development.",
  location: "Kathmandu, Nepal",
  email: "mymailarya0@gmail.com",
  phone: "+977 9703244869",
  phoneHref: "tel:+9779703244869",
  github: "https://github.com/I-Arya-k",
  githubLabel: "github.com/I-Arya-k",
  linkedin: "https://www.linkedin.com/in/arya-khanal",
  linkedinLabel: "linkedin.com/in/arya-khanal",
  education: "Lord Buddha Education Foundation (LBEF)",
  graduationYear: "2027",
  stats: [
    { value: "4", label: "Projects built" },
    { value: "2", label: "Client websites" },
    { value: "9", label: "Technologies" },
    { value: "2027", label: "Graduating" }
  ] satisfies StatItem[],
  journey: [
    {
      period: "Now",
      aboutPeriod: "Now · 2025–2026",
      title: "Web Developer · Client Projects",
      description:
        "Building the frontend for the Shangri-La Globe Travels and Aabha Group websites, using AI-assisted tools for backend features while learning how they work.",
      aboutDescription:
        "Designing and building the responsive frontend for the Shangri-La Globe Travels and Aabha Group Pvt. Ltd. websites, while using AI-assisted workflows for PHP content panels and file upload features and studying how the backend operates.",
      highlight: true
    },
    {
      period: "Expected 2027",
      aboutPeriod: "Expected 2027",
      title: "BSc (Hons) Information Technology",
      description: "Lord Buddha Education Foundation (LBEF), Kathmandu, Nepal.",
      aboutDescription:
        "Lord Buddha Education Foundation (LBEF), Kathmandu, Nepal. Focusing on software engineering, web technologies, databases, and full-stack application architecture through coursework and academic projects like EduNexus and Creative Nexus Club.",
      highlight: false
    },
    {
      period: "Completed 2024",
      aboutPeriod: "Completed 2024",
      title: "Higher Secondary (+2)",
      description: "National Creative Co-Educational School, Kathmandu, Nepal.",
      aboutDescription:
        "National Creative Co-Educational School, Kathmandu, Nepal. Built analytical foundations before transitioning into undergraduate computer science and web development.",
      highlight: false
    }
  ] satisfies JourneyItem[],
  skillPanels: [
    {
      id: "frontend",
      title: "Frontend",
      subtitle: "Core Focus",
      items: [
        { name: "HTML5", note: "Semantic markup" },
        { name: "CSS3", note: "Grid, Flex, Responsive" },
        { name: "JavaScript (ES6+)", note: "DOM & UI logic" },
        { name: "React.js", note: "Component UI" },
        { name: "Tailwind CSS", note: "Utility styling" },
        { name: "Next.js", note: "App Router & SEO" }
      ],
      links: [
        { label: "Shangri-La Globe Travels", to: "#work" },
        { label: "Aabha Group", to: "#work" },
        { label: "Creative Nexus Club", to: "#work" }
      ],
      linksPrefix: "Applied in:"
    },
    {
      id: "backend",
      title: "Backend & Database",
      subtitle: "Learning Path",
      items: [
        { name: "PHP", note: "Basic · Client panels" },
        { name: "Node.js", note: "Basic" },
        { name: "REST APIs", note: "Integration & basics" },
        { name: "ASP.NET Core MVC / C#", note: "Academic (EduNexus)" },
        { name: "MySQL", note: "Basic" },
        { name: "SQLite", note: "Academic (EduNexus)" }
      ],
      links: [
        { label: "EduNexus", to: "#work" },
        { label: "Shangri-La (PHP)", to: "#work" },
        { label: "Aabha Group (PHP)", to: "#work" }
      ],
      linksPrefix: "Applied in:"
    },
    {
      id: "languages",
      title: "Languages",
      subtitle: "Academic & General",
      items: [
        { name: "JavaScript & TypeScript", note: "Web & Frontend" },
        { name: "Python", note: "Scripting & Coursework" },
        { name: "Java", note: "OOP & Coursework" },
        { name: "R", note: "Data & Statistics" }
      ],
      links: [{ label: "BSc (Hons) IT at LBEF", to: "#journey" }],
      linksPrefix: "Background:"
    },
    {
      id: "design-ai",
      title: "Design & AI Workflow",
      subtitle: "Craft & Speed",
      items: [
        { name: "Responsive Web Design", note: "Mobile-first" },
        { name: "UI/UX Design", note: "Layouts & Hierarchy" },
        { name: "ChatGPT & Claude", note: "Debugging & Architecture" },
        { name: "Gemini & Google AI Studio", note: "Rapid Prototyping" }
      ],
      links: [
        { label: "All 4 projects", to: "#work" },
        { label: "Work together", to: "#contact" }
      ],
      linksPrefix: "More:"
    }
  ] satisfies SkillPanel[]
};
