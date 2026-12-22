export const PROFILE = {
  name: "Shaik Ashraf",
  firstName: "Ashraf",
  initials: "SA",
  role: "Full Stack Developer",
  roleLine: "Full Stack Developer (Java + React)",
  experience: "4.5 years",
  currentRole: "Full Stack Developer (Engineer)",
  employer: "GuhaTek Consulting Services Pvt. Ltd.",
  email: "ashrafashu546@gmail.com",
  phone: "+91-9398439866",
  phoneHref: "tel:+919398439866",
  location: "Hyderabad, India",
  github: "https://github.com/Ashraf546",
  linkedin: "https://www.linkedin.com/in/shaik-ashraf-585328214",
  character: "/ashraf-character.webp",
  resume: "/Shaik_Ashraf_Resume_Portfolio.pdf",
  heroVideo: "/hero/ashraf-talking.webm",
  intro: "Hi, I’m Shaik Ashraf, a software engineer based in Hyderabad. I build backend services with Java and Spring Boot, and front ends with React. Most recently, I worked on a cloud-native telecom platform, building connectors and helping teams trace subscriber operations across distributed services. Take a look at my work to see what I built.",
  summary:
    "Full Stack Developer with 4.5 years of experience building enterprise applications with Java, Spring Boot, React, and microservices. My work spans telecom API integrations, event-driven provisioning, and banking dashboards with Spring AI and OpenAI APIs. I also work with SQL and NoSQL databases, observability tools, and CI/CD on AWS and Azure.",
  quote:
    "I build scalable, user-centric web applications with Java, React, and microservices.",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type Skill = {
  name: string;
  symbol: string;
  family: string;
  tint: string;
  projects: string[];
};

export const TELECOM_PROJECT = "VNPT Telecom Integration";

export const SKILLS: Skill[] = [
  { name: "React.js", symbol: "Re", family: "Frontend", tint: "#61dafb", projects: ["ECS UI Framework", "FIG Resiliency & RFB", "GXBI"] },
  { name: "Redux", symbol: "Rx", family: "Frontend", tint: "#764abc", projects: [] },
  { name: "TypeScript", symbol: "Ts", family: "Frontend", tint: "#3178c6", projects: [] },
  { name: "JavaScript", symbol: "Js", family: "Frontend", tint: "#f7df1e", projects: [] },
  { name: "Bootstrap", symbol: "Bs", family: "Frontend", tint: "#7952b3", projects: [] },
  { name: "Material UI", symbol: "Mu", family: "Frontend", tint: "#007fff", projects: [] },
  { name: "Micro Frontends", symbol: "Mf", family: "Frontend", tint: "#3a3a3a", projects: ["ECS UI Framework"] },
  { name: "Java", symbol: "Jv", family: "Backend", tint: "#e76f00", projects: [TELECOM_PROJECT] },
  { name: "Spring Boot", symbol: "Sb", family: "Backend", tint: "#6db33f", projects: [TELECOM_PROJECT, "ECS UI Framework", "FIG Resiliency & RFB", "GXBI"] },
  { name: "Spring MVC", symbol: "Mv", family: "Backend", tint: "#6db33f", projects: [] },
  { name: "Hibernate", symbol: "Hb", family: "Backend", tint: "#59666c", projects: [] },
  { name: "JPA", symbol: "Jp", family: "Backend", tint: "#59666c", projects: [] },
  { name: "Microservices", symbol: "Ms", family: "Backend", tint: "#3a3a3a", projects: ["ECS UI Framework", "GXBI"] },
  { name: "REST APIs", symbol: "Ra", family: "Backend", tint: "#3a3a3a", projects: ["ECS UI Framework", "GXBI"] },
  { name: "JWT", symbol: "Jw", family: "Backend", tint: "#3a3a3a", projects: ["ECS UI Framework"] },
  { name: "MySQL", symbol: "My", family: "Databases", tint: "#4479a1", projects: ["GXBI"] },
  { name: "PostgreSQL", symbol: "Pg", family: "Databases", tint: "#4169e1", projects: ["ECS UI Framework", "GXBI"] },
  { name: "MongoDB", symbol: "Mg", family: "Databases", tint: "#47a248", projects: [TELECOM_PROJECT] },
  { name: "Redis", symbol: "Rd", family: "Databases", tint: "#dc382d", projects: [TELECOM_PROJECT] },
  { name: "OAuth 2.0", symbol: "Oa", family: "Backend", tint: "#3a3a3a", projects: [] },
  { name: "RBAC", symbol: "Rb", family: "Backend", tint: "#3a3a3a", projects: [] },
  { name: "OpenTelemetry", symbol: "Ot", family: "Cloud", tint: "#3a3a3a", projects: [TELECOM_PROJECT] },
  { name: "GitLab CI/CD", symbol: "Gl", family: "Tools", tint: "#fc6d26", projects: [TELECOM_PROJECT] },
  { name: "Spring AI", symbol: "Sa", family: "AI", tint: "#6db33f", projects: ["FIG Resiliency & RFB"] },
  { name: "LLMs and RAG", symbol: "Lr", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "LangChain", symbol: "Lc", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "Function Calling and MCP", symbol: "Mc", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "Embeddings and Vector Search", symbol: "Vs", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "Prompt Engineering", symbol: "Pe", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "AI Output Validation", symbol: "Av", family: "AI", tint: "#3a3a3a", projects: [] },
  { name: "CleverTap (basic)", symbol: "Ct", family: "Tools", tint: "#3a3a3a", projects: [] },
  { name: "JUnit", symbol: "Ju", family: "Testing", tint: "#25a162", projects: [] },
  { name: "Mockito", symbol: "Mo", family: "Testing", tint: "#59666c", projects: [] },
  { name: "Jest", symbol: "Je", family: "Testing", tint: "#c21325", projects: [] },
  { name: "React Testing Library", symbol: "Rt", family: "Testing", tint: "#e10600", projects: [] },
  { name: "Git", symbol: "Gt", family: "Tools", tint: "#f05032", projects: [] },
  { name: "GitHub", symbol: "Gh", family: "Tools", tint: "#181717", projects: [] },
  { name: "Jenkins", symbol: "Jk", family: "Tools", tint: "#d33833", projects: [] },
  { name: "Docker", symbol: "Dk", family: "Tools", tint: "#2496ed", projects: [] },
  { name: "RabbitMQ", symbol: "Rq", family: "Tools", tint: "#ff6600", projects: [TELECOM_PROJECT] },
  { name: "Kong API Gateway", symbol: "Kg", family: "Tools", tint: "#087f5b", projects: [TELECOM_PROJECT] },
  { name: "Helm", symbol: "He", family: "Tools", tint: "#277a9f", projects: [TELECOM_PROJECT] },
  { name: "New Relic", symbol: "Nr", family: "Cloud", tint: "#008060", projects: [TELECOM_PROJECT] },
  { name: "Kafka", symbol: "Kf", family: "Tools", tint: "#231f20", projects: ["ECS UI Framework"] },
  { name: "Kubernetes", symbol: "Ks", family: "Tools", tint: "#326ce5", projects: [TELECOM_PROJECT] },
  { name: "Postman", symbol: "Pm", family: "Tools", tint: "#ff6c37", projects: [] },
  { name: "IntelliJ IDEA", symbol: "Ij", family: "Tools", tint: "#000000", projects: [] },
  { name: "VS Code", symbol: "Vs", family: "Tools", tint: "#007acc", projects: [] },
  { name: "AWS", symbol: "Aw", family: "Cloud", tint: "#ff9900", projects: [] },
  { name: "Splunk", symbol: "Sp", family: "Cloud", tint: "#000000", projects: ["FIG Resiliency & RFB"] },
  { name: "Dynatrace", symbol: "Dy", family: "Cloud", tint: "#1496ff", projects: ["FIG Resiliency & RFB"] },
  { name: "ASM", symbol: "As", family: "Cloud", tint: "#3a3a3a", projects: ["FIG Resiliency & RFB"] },
  { name: "Moogsoft", symbol: "Og", family: "Cloud", tint: "#3a3a3a", projects: [] },
  { name: "Azure", symbol: "Az", family: "Cloud", tint: "#0078d4", projects: ["FIG Resiliency & RFB"] },
  { name: "OpenAI API", symbol: "Ai", family: "AI", tint: "#10a37f", projects: ["FIG Resiliency & RFB"] },
  { name: "Object-Oriented Programming", symbol: "Oo", family: "Concepts", tint: "#3a3a3a", projects: [] },
  { name: "Agile / Scrum", symbol: "Ag", family: "Concepts", tint: "#3a3a3a", projects: [] },
  { name: "CI/CD Pipelines", symbol: "Ci", family: "Concepts", tint: "#3a3a3a", projects: [] },
  { name: "System Design", symbol: "Sd", family: "Concepts", tint: "#3a3a3a", projects: [] },
];

export const FAMILIES = [
  "All",
  "Frontend",
  "Backend",
  "Databases",
  "Testing",
  "Tools",
  "Cloud",
  "Concepts",
  "AI",
] as const;

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  mock: "cards" | "heatmap" | "charts";
};

export const PROJECTS: Project[] = [
  {
    id: "ecs",
    index: "01",
    title: "ECS UI Framework",
    kicker: "Banking Cards Portal · Fiserv",
    description:
      "Modular UI screens for card management, with Spring Boot APIs and a white-label architecture used across banking clients.",
    features: [
      "Card management screens built with React.js and Micro Frontends.",
      "Spring Boot REST APIs for card operations and user management.",
      "White-label architecture aimed at performance and scalability across clients.",
      "JWT authentication and Kafka for asynchronous communication.",
    ],
    tech: ["React.js", "Spring Boot", "REST API", "PostgreSQL", "Kafka", "Micro Frontends", "JWT", "Microservices"],
    mock: "cards",
  },
  {
    id: "fig",
    index: "02",
    title: "FIG Resiliency & RFB",
    kicker: "Banking · Fiserv",
    description:
      "Ready for Business work that improved operational visibility with monitoring, resiliency heatmaps, and health dashboards.",
    features: [
      "Requirements analysis, solutions, and suggestions for system improvements.",
      "Splunk, Dynatrace, and ASM integrated for health monitoring and alerting.",
      "Resiliency heatmaps and system health dashboards.",
      "Built monitoring analytics with Spring AI and OpenAI APIs and surfaced application health in Azure Dashboard.",
    ],
    tech: ["Spring Boot", "React.js", "YAML", "Splunk", "Dynatrace", "ASM", "Azure", "Spring AI", "OpenAI API"],
    mock: "heatmap",
  },
  {
    id: "gxbi",
    index: "03",
    title: "GXBI",
    kicker: "Business Intelligence · Cigna",
    description:
      "A business intelligence platform that brings multi-source data into interactive dashboards.",
    features: [
      "Spring Boot REST APIs for data aggregation and analytics visualization.",
      "Interactive React.js dashboards with charts and tables.",
      "Layouts shaped with the UI/UX team in Figma.",
    ],
    tech: ["React.js", "Spring Boot", "REST API", "PostgreSQL", "MySQL", "Microservices"],
    mock: "charts",
  },
];

export const CERTIFICATIONS = [
  { title: "Microfrontends with React", issuer: "Udemy", detail: "Completed 2024" },
  { title: "Building Microservices with Spring Boot and Spring Cloud", issuer: "Udemy", detail: "Completed 2024" },
  { title: "Webpack: The Complete Guide", issuer: "Udemy", detail: "Completed 2023" },
  { title: "DevOps Certification", issuer: "Frontline Media", detail: "Completed 2026" },
];

export const TIMELINE = [
  {
    year: "25 May 2026 — Present",
    title: PROFILE.currentRole,
    place: `${PROFILE.employer} · Hyderabad, India (Remote)`,
    detail: "Built Java 21 and Spring Boot services connecting Circles.Life CXOS to VNPT. Integrated subscriber APIs and maintained asynchronous provisioning with RabbitMQ and MongoDB.",
  },
  {
    year: "Jul 2022 — 18 May 2026",
    title: "Full Stack Developer",
    place: "Endava (acquired GalaxE.Solutions), Hyderabad",
    detail: "Built Java, Spring Boot, and React applications across banking, operational monitoring, and business intelligence.",
  },
  {
    year: "2018 — 2022",
    title: "B.Tech, Computer Science & Engineering",
    place: "University College of Engineering Narasaraopeta, JNTUK",
    detail: "8.21 CGPA",
  },
  {
    year: "2018",
    title: "Intermediate",
    place: "BIEAP",
    detail: "95.6%",
  },
  {
    year: "2016",
    title: "Secondary School Certificate",
    place: "SSC",
    detail: "9.0 CGPA",
  },
];

export const ID_BACK = [
  PROFILE.roleLine,
  "B.Tech CSE · 8.21 CGPA · JNTUK",
  "GuhaTek Consulting Services · since 25 May 2026",
  "VNPT Telecom Integration · Circles.Life",
  "Cloud deployments and distributed tracing",
];
