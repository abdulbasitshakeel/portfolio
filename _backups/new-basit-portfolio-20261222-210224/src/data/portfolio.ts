export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SpecializationItem {
  id: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  highlight: string;
  iconKey:
  | "code"
  | "responsive"
  | "design"
  | "apps"
  | "ecommerce"
  | "performance"
  | "maintenance"
  | "seo";
}

export type JourneyTabId = "experience" | "education" | "certifications";

export interface JourneyEntry {
  id: string;
  title: string;
  organization: string;
  period?: string;
  location?: string;
  badge?: string;
  description?: string;
  paragraphs?: string[];
  tags?: string[];
}

export type SkillCategory =
  | "Languages"
  | "Frameworks"
  | "State Management"
  | "Styling"
  | "Data & Forms"
  | "Testing & Quality"
  | "Tools"
  | "Deployment";

export interface ProfessionalSkillItem {
  id: string;
  name: string;
  level: number;
  category: SkillCategory;
}

export interface CrmSubProject {
  id: string;
  name: string;
  focus: string;
  summary: string;
  metrics: string[];
  image?: string;
  liveLink?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  impact: string;
  previewKind: "typeflow" | "photo" | "crm" | "velofy" | "image";
  image?: string;
  liveLink?: string;
  highlights: string[];
  stack: string[];
  crmSystems?: CrmSubProject[];
}

export type ArchiveProject = ProjectItem;

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://basit-shakeel.vercel.app",
  name: "Abdul Basit Shakeel",
  alternateName: "Basit Shakeel",
  alternateNames: [
    "AbdulBasitShakeel",
    "abdulbsitshakeel",
    "Basit Shakeel",
    "Abdul Basit",
  ],
  role: "Frontend Web Developer",
  title: "Abdul Basit Shakeel | Frontend Developer (React.js, Next.js & TypeScript)",
  description:
    "Official portfolio of Abdul Basit Shakeel, a Frontend Web Developer specializing in React.js, Next.js, TypeScript, Tailwind CSS and GSAP. Based in Pakistan, working remotely worldwide.",
  email: "basitshakeel2005@gmail.com",
  location: "Pakistan",
  countryCode: "PK",
  resumeUrl: "/images/AbdulBasit-Resume.pdf",
  profileImage: "/images/img4.png",
  // Lightweight JPEG copy of profileImage for crawlers (JSON-LD, sitemap).
  seoImage: "/images/abdul-basit-shakeel.jpg",
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/abdulbasitshakeel/",
  github: "https://github.com/abdulbasitshakeel",
  upwork: "https://www.upwork.com/freelancers/~016d565e19c48a4b34?mp_source=share",
  instagram: "https://www.instagram.com/basittshakeel",
  whatsapp: "https://wa.me/923318035039",
  email: `mailto:${SITE_CONFIG.email}`,
};

export const WHATSAPP_DISPLAY = "+92 331 8035039";

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "My Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HOME_CONTENT = {
  greeting: "Hello, I'm",
  headlineName: "Abdul Basit Shakeel.",
  headlineRole: "Frontend Developer.",
  copy: "Turning ambitious ideas into impactful digital experiences bringing clarity to complex concepts through intuitive design, engaging interactions, and thoughtfully crafted interfaces. Creating meaningful experiences that connect people with products in the simplest way.",
  editorialTagline:
    "Crafting fast, pixel-sharp interfaces where clean code meets seamless user experience.",
  primaryCta: "Hire Me",
};

export const ABOUT_STORY = {
  heading: "Hi, I'm Abdul Basit —",
  subHeading: "Frontend Developer & UI Architect",
  introLead:
    "A passionate Frontend Developer with a keen interest in building innovative and user-focused digital solutions that leave a lasting impression.",
  summary:
    "My journey in web development started with a drive to create impactful online experiences. With a solid foundation in both frontend and backend technologies, I specialize in crafting seamless, responsive websites and scalable web applications that prioritize user experience.",
  paragraphs: [
    "My journey in web development started with a drive to create impactful online experiences. With a solid foundation in both frontend and backend technologies, I specialize in crafting seamless, responsive websites and web applications that prioritize user experience in dynamic environments.",
    "Whether designing refined interfaces or engineering scalable web applications, my focus remains on efficient, easy-to-use solutions—staying on top of the latest industry trends and continuously sharpening my craft.",
    "From interactive dashboards to high-converting product pages, I pair close attention to visual detail with clean, accessible architecture so every build feels fast and reliable.",
  ],
  closingLine:
    "Let's work together to turn your ideas into a remarkable digital experience.",
  specializations: [
    {
      id: "role",
      title: "Professional Role",
      detail:
        "Frontend Developer at EmpireOne BPO Solutions, Inc., building clean modern web UIs.",
    },
    {
      id: "learning",
      title: "Learning",
      detail:
        "Advancing expertise in React.js, Next.js, and scalable modern frontend architectures.",
    },
    {
      id: "specialization",
      title: "Specialization",
      detail:
        "User Interface Development, Responsive Design, and Web Performance Optimization.",
    },
  ] satisfies SpecializationItem[],
};

export const MY_SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    code: "01",
    title: "Web Development",
    category: "Core Engineering",
    description:
      "I specialize in web development, creating scalable websites. My focus is on building high performance sites using the latest technologies for security and reliability.",
    highlight: "Scalable · Secure",
    iconKey: "code",
  },
  {
    id: "responsive-development",
    code: "02",
    title: "Responsive Development",
    category: "Fluid Systems",
    description:
      "Crafting fluid layouts that provide an optimal viewing experience across all devices, from mobile phones to desktops, keeping spacing balanced on every screen size.",
    highlight: "Mobile to 4K",
    iconKey: "responsive",
  },
  {
    id: "ui-ux-implementation",
    code: "03",
    title: "UI/UX Implementation",
    category: "Design Craft",
    description:
      "Transforming Figma, Sketch, or Adobe XD designs into pixel-perfect, interactive websites with crisp typography, clean visual spacing, and consistent component styling.",
    highlight: "Figma · Sketch · XD",
    iconKey: "design",
  },
  {
    id: "interactive-applications",
    code: "04",
    title: "Interactive Applications",
    category: "Dynamic SPAs",
    description:
      "Building dynamic and engaging single-page applications (SPAs) with modern frameworks like React and Vue.js, backed by predictable state flows and instant user feedback.",
    highlight: "React · Next.js · Vue",
    iconKey: "apps",
  },
  {
    id: "ecommerce-platform",
    code: "05",
    title: "E-Commerce Platform",
    category: "Digital Commerce",
    description:
      "I offer E-commerce services to build a powerful store. From user-friendly design to secure payments, I ensure your site is optimized for sales and growth.",
    highlight: "Conversion Ready",
    iconKey: "ecommerce",
  },
  {
    id: "performance-optimization",
    code: "06",
    title: "Performance Optimization",
    category: "Speed & Vitals",
    description:
      "Improving website speed and user experience through code splitting, lazy loading, and smart optimization techniques that keep assets lean and Core Web Vitals fast.",
    highlight: "Code Split · Lazy Load",
    iconKey: "performance",
  },
  {
    id: "maintenance-support",
    code: "07",
    title: "Maintenance & Support",
    category: "Ongoing Care",
    description:
      "Providing ongoing support, bug fixes, and feature updates to keep your web applications running smoothly, securely, and reliably as your business grows.",
    highlight: "Reliable Uptime",
    iconKey: "maintenance",
  },
  {
    id: "seo-accessibility",
    code: "08",
    title: "SEO & Accessibility",
    category: "Web Standards",
    description:
      "Structuring semantic markup, metadata, and accessible keyboard navigation so products rank well in search and serve every visitor cleanly without usability barriers.",
    highlight: "Semantic · WCAG",
    iconKey: "seo",
  },
];

export const JOURNEY_TABS: { id: JourneyTabId; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
];

export const JOURNEY_DATA: Record<JourneyTabId, JourneyEntry[]> = {
  experience: [
    {
      id: "exp-empireone",
      title: "Frontend Web Developer | Remote",
      organization: "EmpireOne BPO Solutions",
      period: "Jul 2025 – Present",
      location: "Toronto, Ontario, Canada",
      badge: "Current",
      paragraphs: [
        "Engineered 5+ customer-facing features and a library of 20+ modular UI components in React.js, Next.js, and TypeScript.",
        "Boosted page load performance by up to 35% through route-level code splitting, lazy loading, and streamlined REST API state handling.",
      ],
    },
    {
      id: "exp-synquix",
      title: "Frontend Developer | Remote",
      organization: "Synquix",
      period: "Mar 2024 – Jun 2025",
      location: "Hyderabad, Pakistan",
      paragraphs: [
        "Shipped 10+ production web modules alongside 15+ mobile-first landing pages crafted with React.js, Next.js, TypeScript, and Tailwind CSS.",
        "Translated intricate Figma prototypes into 30+ reusable interface blocks wired to live REST endpoints via Redux and Context API.",
      ],
    },
    {
      id: "exp-verge",
      title: "Frontend Dev Trainee | NAVTTC",
      organization: "Verge Systems",
      period: "Feb 2024 – May 2024",
      location: "Hyderabad, Pakistan",
      paragraphs: [
        "Trained intensively under the NAVTTC track, building responsive client interfaces with HTML5, CSS3, modern ES6+ JavaScript, and React.js.",
        "Sharpened cross-browser debugging, semantic layout craft, and UI QA practices to consistently ship clean, accessible web experiences.",
      ],
    },
  ],
  education: [
    {
      id: "edu-iqra",
      title: "Bachelors in Software Engineering",
      organization: "Iqra University",
      period: "Oct 2025 - In Progress",
      badge: "In Progress",
      description:
        "Currently pursuing my degree, building on a foundation in software development, programming, and problem-solving.",
      tags: ["Software Engineering", "Programming", "Problem-Solving"],
    },
    {
      id: "edu-anees",
      title: "Intermediate",
      organization: "Anees Hassan College",
      period: "Aug 2022 - Oct 2024",
      description:
        "Completed my intermediate studies, which fostered personal growth and provided a solid foundation for my future endeavors.",
      tags: ["Higher Secondary", "Analytical Foundation", "Critical Thinking"],
    },
    {
      id: "edu-promising",
      title: "Matriculation",
      organization: "The Promising High School",
      period: "Jan 2020 - Jul 2022",
      description:
        "Completed my matriculation studies, which helped me build a strong foundation for my future academic and personal growth.",
      tags: ["Academic Foundation", "Discipline", "Core Sciences"],
    },
  ],
  certifications: [
    {
      id: "cert-udemy-react",
      title: "React JS Certificate",
      organization: "Udemy",
      badge: "Certified",
      description:
        "Strengthened practical command of component-based UI architecture, state handling, and building responsive React.js web applications.",
    },
    {
      id: "cert-aptech",
      title: "Web Development",
      organization: "Aptech Learning",
      badge: "Certified",
      description:
        "Certified in modern technologies including HTML5, CSS3, JavaScript, jQuery, and Bootstrap through an intensive, hands-on program.",
    },
    {
      id: "cert-10pearls",
      title: "Certified Web Developer",
      organization: "10 Pearls University",
      badge: "Certified",
      description:
        "Established a strong foundation in frontend technologies, including HTML, CSS, and JavaScript, with hands-on development experience.",
    },
    {
      id: "cert-pixelhouse",
      title: "CIT Diploma",
      organization: "Pixel House Hyderabad",
      badge: "Certified",
      description:
        "Built a strong practical foundation in core computing systems, digital workflows, and fundamental IT skills through guided training.",
    },
  ],
};

export const PROFESSIONAL_SKILLS: ProfessionalSkillItem[] = [
  { id: "html5", name: "HTML5", level: 100, category: "Languages" },
  { id: "css3", name: "CSS3 (Flex, Grid)", level: 100, category: "Languages" },
  { id: "javascript", name: "JavaScript (ES6+)", level: 100, category: "Languages" },
  { id: "typescript", name: "TypeScript", level: 91, category: "Languages" },
  { id: "react", name: "React.js", level: 90, category: "Frameworks" },
  { id: "next", name: "Next.js", level: 90, category: "Frameworks" },
  { id: "redux", name: "Redux", level: 92, category: "State Management" },
  { id: "context-api", name: "React Context API", level: 94, category: "State Management" },
  { id: "bootstrap", name: "Bootstrap", level: 100, category: "Styling" },
  { id: "tailwind", name: "Tailwind CSS", level: 98, category: "Styling" },
  { id: "sass", name: "Sass/SCSS", level: 90, category: "Styling" },
  { id: "styled-components", name: "Styled Components", level: 88, category: "Styling" },
  { id: "rwd", name: "Responsive Design", level: 100, category: "Styling" },
  { id: "figma-to-code", name: "Figma to Code", level: 97, category: "Styling" },
  { id: "web-design", name: "Web Design", level: 95, category: "Styling" },
  { id: "psd-html", name: "PSD to HTML5", level: 100, category: "Styling" },
  { id: "rest-apis", name: "REST APIs", level: 90, category: "Data & Forms" },
  { id: "tanstack-query", name: "TanStack Query (React Query)", level: 88, category: "Data & Forms" },
  { id: "git", name: "Git & GitHub", level: 100, category: "Tools" },
  { id: "jira", name: "Jira", level: 90, category: "Tools" },
  { id: "devtools", name: "Chrome DevTools", level: 95, category: "Tools" },
  { id: "vercel-netlify", name: "Hostinger, GoDaddy & Others", level: 95, category: "Deployment" },
  { id: "github-actions", name: "GitHub Actions (CI/CD)", level: 88, category: "Deployment" },
  { id: "full-website", name: "Full Website Creation", level: 100, category: "Deployment" },
];

export const SOFT_SKILLS: string[] = [
  "Problem-Solving",
  "Communication",
  "Team Collaboration",
  "Attention to Detail",
  "Time Management",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "typeflow",
    code: "01 / Next.js",
    title: "TypeFlow Typing Platform",
    category: "Performance web app",
    summary:
      "Real-time typing speed and accuracy engine built with Next.js for zero-latency keystroke telemetry.",
    impact: "Instant WPM feedback loop with responsive keyboard ergonomics.",
    previewKind: "typeflow",
    image: "/images/projects/typeflow.png",
    liveLink: "https://typeflow-application.vercel.app/",
    highlights: [
      "Sub-frame keystroke tracking with live WPM and accuracy readouts",
      "Distraction-free session state engineered for sustained focus",
      "Fast Next.js route architecture with crisp responsive breakpoints",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "photo-enhancer",
    code: "02 / Next.js",
    title: "Photo Enhancer Tool",
    category: "Media utility",
    summary:
      "High-speed photo enhancement interface delivering rapid visual tuning and side-by-side comparison.",
    impact: "Streamlined upload-to-export workflow with zero UI friction.",
    previewKind: "photo",
    image: "/images/projects/pht.png",
    liveLink: "https://photo-enhancer-tool-iota.vercel.app/",
    highlights: [
      "Interactive before/after visual inspection slider",
      "High-contrast studio controls built for fast parameter adjustments",
      "Optimized Next.js client pipeline for responsive previews",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
  },
  {
    id: "crm-dashboards",
    code: "03 / React & Next.js",
    title: "CRM Dashboards",
    category: "Enterprise operations",
    summary:
      "Suite of high-density CRM platforms built to cut operator clicks and surface live pipeline metrics.",
    impact: "Unified workflows across tire retail, lead conversion, and sample tracking.",
    previewKind: "crm",
    highlights: [
      "Simple Tire Dashboard: Order & inventory telemetry built for fast filtering",
      "Leads Management Dashboard: Redux-powered pipeline conversion and stage tracking",
      "Sample Management Dashboard: Next.js & TypeScript operational lifecycle console",
    ],
    stack: ["React.js", "Next.js", "Redux", "TypeScript", "REST APIs"],
    crmSystems: [
      {
        id: "simple-tire",
        name: "Simple Tire Dashboard",
        focus: "Inventory & order operations",
        summary:
          "Streamlined CRM giving operations teams instant status updates and clean order table filtering.",
        metrics: ["Fast status filtering", "Role-ready views", "REST API sync"],
        image: "/images/projects/simple-tire-crm.png",
        liveLink: "https://simple-tyrr.vercel.app/",
      },
      {
        id: "leads-crm",
        name: "Leads Management Dashboard",
        focus: "Sales pipeline velocity",
        summary:
          "High-performing Redux-backed CRM tracking lead assignment, stage velocity, and conversion rates.",
        metrics: ["Redux state tree", "Conversion telemetry", "Zero-lag tables"],
        image: "/images/projects/leads-management-crm.png",
        liveLink: "https://master-lead-dashboard.vercel.app/",
      },
      {
        id: "sample-crm",
        name: "Sample Management Dashboard",
        focus: "Lifecycle tracking",
        summary:
          "Modular Next.js dashboard built with TypeScript to monitor sample approvals and fulfillment milestones.",
        metrics: ["Next.js App Router", "TypeScript contracts", "Status audit trail"],
        image: "/images/projects/sample-management-crm.png",
        liveLink: "https://sample-dashboard-alpha-eight.vercel.app/",
      },
    ],
  },
  {
    id: "velofy",
    code: "04 / React.js",
    title: "Velofy",
    category: "Single-page app",
    summary:
      "Sleek React single-page application engineered for rapid navigation and fluid component transitions.",
    impact: "Modular UI system delivering crisp responsiveness across viewports.",
    previewKind: "velofy",
    image: "/images/projects/velofy.png",
    liveLink: "https://velofy-five.vercel.app/",
    highlights: [
      "Instant view switching powered by modular React component architecture",
      "Consistent spacing, typography, and accessible interactive states",
      "Clean REST API integration for dynamic data rendering",
    ],
    stack: ["React.js", "JavaScript", "CSS3", "REST APIs"],
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "close-protection",
    code: "05 / Next.js",
    title: "Close Protection",
    category: "Security & logistics",
    summary:
      "Fast, executive-grade website for a security agency with accessible inquiry flows.",
    impact: "High-trust brand presentation engineered for rapid client conversions.",
    previewKind: "image",
    image: "/images/projects/cpal.png",
    liveLink: "https://security-and-transportation.vercel.app/",
    highlights: [
      "Executive-grade dark & high-contrast service presentation",
      "Fast Next.js route loading with clean responsive breakpoints",
      "Streamlined consultation and inquiry contact pathways",
    ],
    stack: ["Next.js", "React.js", "Tailwind CSS", "SEO"],
  },
  {
    id: "trimix",
    code: "06 / Web Dev",
    title: "Trimix",
    category: "Corporate website",
    summary:
      "Responsive, high-performance corporate website with precision layout grids.",
    impact: "Clean multi-device layout built for fast load times and clarity.",
    previewKind: "image",
    image: "/images/projects/TRIMIX.png",
    liveLink: "https://trimix.vercel.app/",
    highlights: [
      "Precision Bootstrap & CSS3 grid architecture across viewports",
      "Lightweight assets tuned for snappy page rendering",
      "Clear visual hierarchy for corporate service offerings",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
  {
    id: "nippon-motors",
    code: "07 / Web Dev",
    title: "Nippon International Trading Motors",
    category: "Automotive showcase",
    summary:
      "Optimized automotive trading showcase with high-contrast vehicle specification cards.",
    impact: "Structured inventory browsing tailored for international buyers.",
    previewKind: "image",
    image: "/images/projects/nippon.png",
    liveLink: "https://nippon-international-trading-motors.vercel.app/",
    highlights: [
      "High-contrast vehicle catalog cards with crisp typography",
      "Responsive layout engineered for mobile and desktop buyers",
      "Clean JavaScript interactivity for vehicle browsing",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  },
  {
    id: "allyzent",
    code: "08 / Web Dev",
    title: "Allyzent",
    category: "Marketing platform",
    summary:
      "Conversion-focused marketing website engineered for clarity and lightweight DOM speed.",
    impact: "Minimalist layout keeping bounce rates low and CTAs prominent.",
    previewKind: "image",
    image: "/images/projects/allyzent.png",
    liveLink: "https://allyzent.vercel.app/",
    highlights: [
      "Lightweight semantic HTML5 & CSS3 architecture",
      "Focused conversion sections with balanced whitespace",
      "Smooth cross-browser responsive behavior",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "synquix-site",
    code: "09 / Web Dev",
    title: "Synquix",
    category: "Digital agency",
    summary:
      "Digital agency showcase presenting multi-section service architectures.",
    impact: "Cohesive agency portfolio driving direct service inquiries.",
    previewKind: "image",
    image: "/images/projects/synquix.png",
    liveLink: "https://synquix.com/",
    highlights: [
      "Multi-section digital services showcase with clear navigation",
      "Responsive Bootstrap grid paired with custom CSS3 styling",
      "Optimized production assets for fast first paint",
    ],
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
  },
  {
    id: "technova",
    code: "10 / Web Dev",
    title: "TechNova",
    category: "Tech startup",
    summary:
      "Modern startup landing experience crafted with Sass/SCSS and crisp scroll rhythm.",
    impact: "Polished product storytelling built with modular SCSS partials.",
    previewKind: "image",
    image: "/images/projects/Nova.png",
    liveLink: "https://tech-nova-alpha.vercel.app/",
    highlights: [
      "Modular Sass/SCSS design tokens and reusable sections",
      "Crisp startup landing hierarchy for tech product launches",
      "Smooth responsive scaling across desktop and mobile",
    ],
    stack: ["HTML5", "Sass/SCSS", "JavaScript"],
  },
  {
    id: "solid",
    code: "11 / React.js",
    title: "Solid",
    category: "Interactive React app",
    summary:
      "Interactive React application demonstrating composable UI/UX component patterns.",
    impact: "Reusable React interface blocks with predictable component state.",
    previewKind: "image",
    image: "/images/projects/Nova2.png",
    liveLink: "https://solidwebsite.vercel.app/",
    highlights: [
      "Composable React.js UI sections with clean prop contracts",
      "Interactive UI/UX flows built for responsive screens",
      "Clean CSS3 styling with snappy state updates",
    ],
    stack: ["React.js", "JavaScript", "CSS3"],
  },
  {
    id: "salary-calculator",
    code: "12 / React.js",
    title: "Salary Calculator",
    category: "Utility web app",
    summary:
      "Instant compensation breakdown tool with live tax and deduction computation.",
    impact: "Zero-latency financial calculations across multiple time units.",
    previewKind: "image",
    image: "/images/projects/salary-calculator.png",
    liveLink: "https://react-salary-calculator.vercel.app/",
    highlights: [
      "Real-time monthly, yearly, daily, hourly, and minute breakdown",
      "Multi-currency selector with clean instant recalculation",
      "Accessible form controls styled with Tailwind CSS",
    ],
    stack: ["React.js", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "autoelegance",
    code: "13 / Web Dev",
    title: "AutoElegance",
    category: "Automotive showcase",
    summary:
      "Editorial automotive web experience balanced for desktop and mobile viewports.",
    impact: "Refined visual presentation tailored for luxury automotive branding.",
    previewKind: "image",
    image: "/images/projects/Nova3.png",
    liveLink: "https://auto-elegenace.vercel.app/",
    highlights: [
      "Editorial automotive gallery & showcase layout",
      "Balanced typography and responsive image framing",
      "Clean vanilla JavaScript interactions",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
];

export const CONTACT_INFO = {
  email: SITE_CONFIG.email,
  workMode: "Remote",
  location: SITE_CONFIG.location,
  resumeUrl: SITE_CONFIG.resumeUrl,
};
