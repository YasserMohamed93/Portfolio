// Everything the site says about me lives here, so updating the portfolio means editing this file.

export const profile = {
  name: "Yasser Nasr",
  title: "Senior full-stack software engineer / Integrator",
  tagline: "Factory robot control systems by day, web platforms on Next.js and ASP.NET Core as a freelancer.",
  summary:
    "I have spent 7+ years building warehouse and robot control systems for factories in Japan, connecting PLCs and embedded devices to backend services, databases, APIs and operator UIs. Since 2024 I also build and ship full-stack web platforms as a freelancer, on Next.js, React and ASP.NET Core hosted on Azure.",
  location: "Based in Japan",
  languages: "Arabic, English and Japanese (JLPT N2)",
  email: "yasser.nasr1993@yahoo.com",
  website: "https://portfolio-tau-ten-ivjo21xk3n.vercel.app/",
  links: {
    linkedin: "https://www.linkedin.com/in/yasser-nasr-86b903170/",
    github: "https://github.com/YasserMohamed93",
  },
};

export const stats = [
  { value: "7+", label: "years building production systems" },
  { value: "130", label: "robots run by one system I built" },
  { value: "6", label: "factory projects for manufacturers" },
  { value: "3", label: "languages: Arabic, English, Japanese" },
];

export const projects = [
  {
    slug: "egyishop",
    name: "EgyIShop",
    kind: "Personal project · Online marketplace",
    summary:
      "A bilingual Arabic and English marketplace where Egyptian small shops list products and buyers order and pay with InstaPay.",
    points: [
      "Buyer, seller and admin roles, each with their own pages",
      "Order flow with payment proof, cancellation requests and rejection",
      "Rate limits, upload checks by file content, real logout, hashed view counting",
      "CI/CD with GitHub Actions to Azure App Service",
    ],
    tags: ["ASP.NET Core", ".NET 10", "Next.js", "React", "SQL Server", "Azure"],
    link: { href: "/projects/egyishop/", label: "Read the case study" },
  },
  {
    name: "WaterIShop",
    kind: "Freelance · Online marketplace",
    summary:
      "My largest freelance project: a marketplace where every account can both buy and sell, built end to end.",
    points: [
      "Passwordless login with one-time codes over WhatsApp (Meta Cloud API) and email",
      "JWT sessions with automatic refresh and per-device logout; HMAC-signed WhatsApp webhook",
      "Catalogue with variants, picture uploads to Azure Blob via managed identity, recommendations",
      "Per-IP and per-account rate limits, log masking, hashed visitor ids, account deletion",
    ],
    tags: ["ASP.NET Core", "Next.js", "Azure SQL", "WhatsApp Cloud API", "GitHub Actions"],
    note: "Client project: source code is private.",
  },
  {
    name: "Warehouse and robot control systems",
    kind: "Meiwa e-Tec · Factory digital transformation",
    summary:
      "Systems that move factory parts between storage and production lines, for manufacturers including Toyota, Denso and Nabtesco.",
    points: [
      ".NET microservices (Minimal API, Worker Service, gRPC) that dispatch robot transport commands",
      "Real-time PLC and embedded device communication over TCP/IP",
      "Operator UIs to watch live device values, retry commands and track robots on a map, updated over MQTT",
      "On-site testing and commissioning at customer factories",
    ],
    tags: [".NET", "gRPC", "MQTT", "TCP/IP", "SQL Server", "Oracle", "Blazor"],
    note: "Work for clients: no public code or screenshots.",
  },
  {
    name: "E-Commerce storefront",
    kind: "Code sample · React",
    summary:
      "A single-page shopping app in React 19 and Vite, using the DummyJSON REST API.",
    points: [
      "Product list with filters and sorting, product details and cart",
      "Cart with stock-limit checks, saved in localStorage",
      "JWT login with session restore, user pages and a 404 page",
    ],
    tags: ["React 19", "Vite", "Redux Toolkit", "React Router", "SCSS"],
    link: { href: "https://github.com/YasserMohamed93/ECommerce", label: "View the code on GitHub" },
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "Meiwa e-Tec",
    when: "Dec 2019 – present",
    about: "Factory digital transformation: warehouse and robot control systems for manufacturing clients, in teams of 2 to 7. Team lead experience and technical contact with clients.",
    items: [
      { name: "Takaoka: BEV warehouse control system, 80 robots", when: "2024 – present" },
      { name: "CI Medical: warehouse control system, 130 robots", when: "2023 – 2024" },
      { name: "Nabtesco: warehouse control system, processing and assembly lines", when: "2021 – 2023" },
      { name: "SPS Tsutsumi Factory: AGV, MIO and SIO API integration", when: "2021" },
      { name: "Denso Factory: warehouse control system API", when: "2020 – 2021" },
      { name: "Toyota: AI engine sound analysis review system", when: "2020" },
    ],
  },
  {
    role: "Freelance Full-Stack Web Developer",
    org: "Self-employed",
    when: "2024 – present",
    about: "Websites and web applications for clients, end to end: design, build, hosting, domain and DNS, and maintenance.",
    items: [],
  },
  {
    role: "Freelance Japanese Translator and Interpreter",
    org: "Japanese, Arabic, English",
    when: "2021 – present",
    about: "Translation and coordination for the Egyptian Cultural Office and the Embassy of Egypt in Japan; technical and medical documents; spoken interpretation.",
    items: [],
  },
];

export const skills = [
  { group: "Backend", items: [".NET 8 / .NET 10", "ASP.NET Core Web API", "Minimal API", "Worker Service", "gRPC", "Entity Framework", "Dapper", "Node.js"] },
  { group: "Frontend", items: ["React", "Next.js", "Blazor", "ASP.NET MVC", "WinForms", "HTML", "CSS / SCSS"] },
  { group: "Databases", items: ["SQL Server / Azure SQL", "Oracle", "MySQL", "Schema design", "Stored procedures"] },
  { group: "Integration", items: ["REST APIs", "gRPC", "MQTT", "TCP/IP", "PLC and embedded devices", "WhatsApp Cloud API", "JWT"] },
  { group: "Cloud and DevOps", items: ["Azure App Service", "Azure Blob Storage", "Managed Identity", "AWS", "GitHub Actions", "Azure DevOps", "Git"] },
  { group: "Languages", items: ["C#", "JavaScript", "SQL"] },
];

export const education = [
  { name: "B.Sc. Electronics and Communications Engineering", where: "Arab Academy for Science, Technology and Maritime Transport, Egypt" },
  { name: "Diploma in Embedded Systems", where: "AMIT Learning, Egypt" },
  { name: "Wireless Systems and Backbone Networks", where: "NTI, Egypt (6-month course)" },
  { name: "JLPT N2", where: "Japanese-Language Proficiency Test, Dec 2020" },
  { name: "7th place, NRSC 2015", where: "OFDMA physical-layer project in VHDL" },
];
