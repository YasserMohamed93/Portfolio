// Everything the site says in English. ar.js and ja.js have the same shape, so a change here
// usually needs the same change there. Email and profile links are in index.js.

const en = {
  dir: "ltr",
  meta: { title: "Yasser Mohamed · Full-stack engineer" },
  nav: { label: "Main", language: "Language", projects: "Projects", experience: "Experience", skills: "Skills", contact: "Contact" },

  profile: {
    name: "Yasser Mohamed",
    fullName: "Yasser Nasr Zaki Zaki Mohamed",
    title: "Senior full-stack software engineer / Integrator",
    tagline: "Factory robot control systems by day, web platforms on Next.js and ASP.NET Core as a freelancer.",
    summary:
      "I have spent 7+ years building warehouse and robot control systems for factories in Japan, connecting PLCs and embedded devices to backend services, databases, APIs and operator UIs. Since 2024 I also build and ship full-stack web platforms as a freelancer, on Next.js, React and ASP.NET Core hosted on Azure.",
    about: "Based in Japan. Speaks Arabic, English and Japanese (JLPT N2).",
  },

  home: {
    seeProjects: "See my projects",
    inNumbers: "In numbers",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    education: "Education and certificates",
    contactTitle: "Get in touch",
    contactText: "Email me, message me on LinkedIn, or look through my code on GitHub.",
    copyEmail: "Copy email",
    emailCopied: "Copied!",
    // CV files in public/cv/. Arabic shows the English CV; Japanese shows its own two.
    cv: [{ label: "Download CV", file: "/cv/Yasser_Mohamed_CV.pdf", name: "Yasser_Mohamed_CV.pdf" }],
    floorLabel: "Drawing of a warehouse floor with storage racks and robots carrying parts to a production line",
  },

  stats: [
    { value: "7+", label: "years building production systems" },
    { value: "130", label: "robots run by one system I built" },
    { value: "6", label: "factory projects for manufacturers" },
    { value: "3", label: "languages: Arabic, English, Japanese" },
  ],

  // A project with a slug has its own case-study page.
  projects: [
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
      summary: "My largest freelance project: a marketplace where every account can both buy and sell, built end to end.",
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
      summary: "A single-page shopping app in React 19 and Vite, using the DummyJSON REST API.",
      points: [
        "Product list with filters and sorting, product details and cart",
        "Cart with stock-limit checks, saved in localStorage",
        "JWT login with session restore, user pages and a 404 page",
      ],
      tags: ["React 19", "Vite", "Redux Toolkit", "React Router", "SCSS"],
      link: { href: "https://github.com/YasserMohamed93/ECommerce", label: "View the code on GitHub" },
    },
  ],

  experience: [
    {
      role: "Software Engineer",
      org: "Meiwa e-Tec",
      when: "Dec 2019 – present",
      about:
        "Factory digital transformation: warehouse and robot control systems for manufacturing clients, in teams of 2 to 7. Team lead experience and technical contact with clients.",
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
      about:
        "Translation and coordination for the Egyptian Cultural Office and the Embassy of Egypt in Japan; technical and medical documents; spoken interpretation.",
      items: [],
    },
  ],

  skills: [
    { group: "Backend", items: [".NET 8 / .NET 10", "ASP.NET Core Web API", "Minimal API", "Worker Service", "gRPC", "Entity Framework", "Dapper", "Node.js"] },
    { group: "Frontend", items: ["React", "Next.js", "Blazor", "ASP.NET MVC", "WinForms", "HTML", "CSS / SCSS"] },
    { group: "Databases", items: ["SQL Server / Azure SQL", "Oracle", "MySQL", "Schema design", "Stored procedures"] },
    { group: "Integration", items: ["REST APIs", "gRPC", "MQTT", "TCP/IP", "PLC and embedded devices", "WhatsApp Cloud API", "JWT"] },
    { group: "Cloud and DevOps", items: ["Azure App Service", "Azure Blob Storage", "Managed Identity", "AWS", "GitHub Actions", "Azure DevOps", "Git"] },
    { group: "Languages", items: ["C#", "JavaScript", "SQL"] },
  ],

  education: [
    { name: "B.Sc. Electronics and Communications Engineering", where: "Arab Academy for Science, Technology and Maritime Transport, Egypt" },
    { name: "Diploma in Embedded Systems", where: "AMIT Learning, Egypt" },
    { name: "Wireless Systems and Backbone Networks", where: "NTI, Egypt (6-month course)" },
    { name: "JLPT N2", where: "Japanese-Language Proficiency Test, Dec 2020" },
    { name: "7th place, NRSC 2015", where: "OFDMA physical-layer project in VHDL" },
  ],

  orderRoute: {
    label: "Order statuses: waiting for payment, confirmed, shipped, delivered. Before shipping, an order can end as cancelled or rejected.",
    stations: [
      { name: "Waiting for payment", detail: "InstaPay proof uploaded" },
      { name: "Confirmed", detail: "Seller checked payment" },
      { name: "Shipped", detail: "On its way to the buyer" },
      { name: "Delivered", detail: "Order complete" },
    ],
    cancelled: "Cancelled or rejected",
  },

  egyishop: {
    title: "EgyIShop case study",
    description: "A bilingual online marketplace for Egyptian small shops, built with ASP.NET Core, Next.js and Azure.",
    back: "← All projects",
    lede: "A bilingual online marketplace where Egyptian small shops list their products, and buyers order and pay with InstaPay.",
    meta: [
      ["Role", "Solo full-stack developer: design, API, database, front end, deployment"],
      ["Built", "October to November 2026"],
      ["Runs on", "Azure App Service, Azure SQL, Azure Blob Storage"],
    ],
    figuresLabel: "Project size",
    // Every figure here was counted from the project's own code.
    figures: [
      { value: "3", label: "roles: buyer, seller, admin" },
      { value: "35", label: "pages in the web app" },
      { value: "10", label: "API controllers" },
      { value: "21", label: "database tables" },
      { value: "2", label: "languages, Arabic and English" },
      { value: "5 MB", label: "picture limit, checked by content" },
    ],
    routeTitle: "Every order follows one path",
    routeText: "The buyer pays the shop by InstaPay and uploads a screenshot. Only then can the seller move the order forward.",
    routeNotes: [
      { bold: "Before confirmation", text: " the buyer can cancel straight away." },
      { bold: "After confirmation", text: " the buyer can only ask to cancel; the seller accepts or declines." },
      { bold: "Until it ships", text: " the seller can reject the order." },
    ],
    problemTitle: "Small shops sell on social media, where buyers can't find or trust them",
    problemText:
      "Many small businesses in Egypt sell only through Facebook and Instagram posts. Buyers can't search across shops, compare products or see who is reliable, and every order is arranged by hand in private messages.",
    answerTitle: "EgyIShop gives each one a real shop, orders and moderation",
    answerText:
      "Each seller gets a shop page with its own address, a product catalogue with variants, and an order system. Payment uses InstaPay, which buyers in Egypt already use. Admins review reports about products, users and shops, so bad actors can be removed.",
    rolesTitle: "Three kinds of user, each with their own tools",
    roles: [
      {
        who: "Buyers",
        items: [
          "Browse products and shops by category and location",
          "See similar products, and what other viewers of a product also viewed",
          "Cart, checkout and InstaPay payment proof upload",
          "Track orders, cancel or ask to cancel",
          "Review only products they bought",
          "Report a product, a user or a shop",
        ],
      },
      {
        who: "Sellers",
        items: [
          "A shop page with location and social links",
          "Products with pictures and variants such as size or colour",
          "Optional daily sales limit per product or variant",
          "Confirm payment, mark shipped and delivered, or reject",
          "Sales and product view statistics",
          "Email notice for every new order",
        ],
      },
      {
        who: "Admins",
        items: [
          "Dashboard of platform statistics and popularity rankings",
          "Grant seller subscriptions of 1 to 12 months",
          "Review reports: open, resolved or dismissed",
          "Manage categories and shop types",
          "Inbox for contact messages and seller requests",
          "User details, roles and reported accounts",
        ],
      },
    ],
    archTitle: "A Next.js front end over an ASP.NET Core API",
    archText:
      "The API is split into services by feature (accounts, products, orders, shops, reviews, reports, admin, storage, messaging), with request and response models kept apart from the database entities.",
    arch: {
      browser: ["Browser", "Arabic and English, with right-to-left layout"],
      front: ["Next.js front end", "React 19 and Redux; an /api proxy passes on the real client address"],
      api: ["ASP.NET Core API", ".NET 10, JWT auth, rate limits, background cleanup job"],
      stores: [
        ["SQL Server", "21 tables through EF Core"],
        ["Azure Blob", "Product pictures"],
        ["SMTP email", "Codes and order notices"],
      ],
    },
    pipeline:
      "GitHub Actions builds every pull request and deploys each push to master to Azure App Service. A health endpoint lets Azure check that the database is reachable.",
    challengesTitle: "Problems I solved along the way",
    challenges: [
      { title: "Rate limits that know who is calling", body: "Login and sign-up allow 10 requests a minute per IP address. Contact messages, reports and phone reveals allow 30 per 10 minutes per account. The real client IP is worked out behind Azure's front end and the Next.js proxy first." },
      { title: "Uploads that can't pretend to be pictures", body: "Only JPG, PNG and WebP up to 5 MB are accepted, and each file's first bytes must match its type, so a renamed HTML page is refused. Every response also tells browsers not to guess content types." },
      { title: "Logout that really ends the session", body: "Each request checks its token against a list of revoked sessions in one database query. A daily background job removes expired tokens and codes so those tables stay small." },
      { title: "Counting views without storing who viewed", body: "Each person counts once per product or shop. IP addresses and visitor ids are stored only as keyed hashes (HMAC), so they can't be turned back into addresses." },
      { title: "Popularity that favours shops busy now", body: "Rankings score the last 30 days of visits, views and phone reveals, so an active shop rises above one that was busy long ago. Owners' visits to their own pages are never counted." },
      { title: "Seller access that ends on its own", body: "An admin grants 1 to 12 months of selling. When the time runs out, the account is a buyer again and its products are hidden, with no scheduled job needed." },
    ],
    techTitle: "Technology",
    techHead: ["Layer", "Technology", "Used for"],
    stack: [
      ["Backend", "ASP.NET Core Web API, .NET 10, C#", "Controllers, feature services, background jobs"],
      ["Data", "SQL Server and Azure SQL, Entity Framework Core", "21 tables, with SQL scripts to create and seed the database"],
      ["Front end", "Next.js 16, React 19, Redux Toolkit, Axios", "Pages, app state, API calls"],
      ["Styling", "Bootstrap 5, SCSS", "One theme file sets every colour"],
      ["Auth", "JWT bearer tokens with revocation", "Login, roles, real logout"],
      ["Files", "Azure Blob Storage", "Product pictures"],
      ["Email", "MailKit over SMTP", "Verification codes, password reset, order notices"],
      ["Delivery", "GitHub Actions, Azure App Service", "Build on pull request, deploy on master"],
    ],
    learnedTitle: "What I learned",
    learned: [
      "Designing a system with several roles and clear rules about who can do what.",
      "Taking a project from local code to a live Azure deployment with automatic builds.",
      "Building security and privacy in from the start instead of adding them later.",
    ],
    liveTitle: "See it working",
    live: { before: "The live site is at ", after: "." },
    privateCode: "The source code is private. I'm happy to walk through the architecture and the code in an interview.",
    footnote: "Figures on this page are counted from the project's own code.",
  },
};

export default en;
