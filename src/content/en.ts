import type { Content } from "./types";

export const en: Content = {
  name: "Abdulmalik Almasud",
  headline: "AI Solutions & Transformation | Software Engineering",
  description: "I’m Abdulmalik Almasud, a software developer in Riyadh. I help teams evaluate AI solutions and build applications for ordering, publishing and customer support.",
  intro: "I’m a software developer working in AI and enterprise systems. I help teams decide where AI could be useful and which tools fit their needs. I design and build the software myself and manage the rollout.",
  location: "Riyadh, Saudi Arabia",
  nav: {
    products: "Projects",
    experience: "Experience",
    expertise: "Expertise",
    credentials: "Qualifications",
    contact: "Contact",
  },
  skip: "Skip to content",
  menu: "Menu",
  cv: "Download CV",
  contact: "Get in touch",
  top: "Back to top",
  selected: "Selected projects",
  details: "Project details",
  close: "Close",
  diagram: "How it works",
  layers: ["Users", "Application", "Data & services"],
  visit: "Visit website",
  mentionsTitle: "Also worth mentioning",
  mentions: {
    "Huda-Al-Quran": {
      name: "Huda Al Quran",
      description: "A React Native Quran reader with surah search and a bookmark to pick up where you left off.",
    },
    "ERP-Frontend": {
      name: "ERP dashboard",
      description: "A React and TypeScript prototype for comparing income and expenses and reviewing invoices.",
    },
    "c-sharp-inventory_management": {
      name: "Inventory manager",
      description: "A C# console app that checks storage capacity and groups stock by arrival date.",
    },
  },
  projects: {
    shihab: {
      status: "Client pilot",
      summary: "A restaurant ordering platform with multiple branches per restaurant and AI-assisted menu setup.",
      work: [
        "I worked with the client to design and build the pilot. Each restaurant has its own menus, branches and orders. I built the interfaces for customers, restaurant staff, drivers and platform administrators.",
        "A restaurant owner can start with a photo of a dish. The AI drafts a description and guides them through the remaining item details. For add-ons, they can choose a template or describe the options they want to the assistant.",
        "I built the delivery and pickup flows, WhatsApp order notifications and scheduled jobs. The platform calculates VAT from tax-inclusive prices.",
      ],
      layers: [
        ["Customers", "Restaurants", "Drivers", "Administrators"],
        ["Next.js · Arabic and English", "AI menu assistant"],
        ["Supabase / PostgreSQL · tenants, branches and orders", "Baileys · WhatsApp worker", "node-cron · scheduling", "Google Maps · delivery distances", "Cloudinary · menu photos"],
      ],
      scope: "The pilot uses payment on delivery. It doesn’t include card payments, ZATCA e-invoicing or a native mobile app.",
    },
    postwave: {
      status: "Live · In active development",
      summary: "A tool for creating, refining and scheduling social posts in Arabic and English with generative AI.",
      work: [
        "I designed the architecture and built the web app. Businesses add their brand and product details, then use them to generate images, captions, carousels and videos.",
        "I integrated OpenAI and Gemini into the editor so users can refine content before adding it to their calendar. I also built scheduled publishing and integrated subscription billing.",
        "The publishing service sends posts to Instagram, LinkedIn, Threads, TikTok and X through the Post for Me API.",
      ],
      layers: [
        ["Businesses", "Agencies", "Administrators"],
        ["Next.js · editor, calendar, API routes and scheduled jobs"],
        ["OpenAI & Gemini · text and images", "Supabase · brands, posts and schedules", "Cloudinary · media", "Remotion · video rendering", "Post for Me · publishing", "PayTabs · billing"],
      ],
      scope: "The Facebook connection isn’t enabled.",
    },
    moeen: {
      status: "In development · Pre-launch MVP",
      summary: "A WhatsApp support assistant that answers questions using each business’s own information and instructions.",
      work: [
        "I built a dashboard where a business can connect WhatsApp by QR code, maintain its knowledge base and reply to customers.",
        "I wrote a background service to handle messages and generate replies with OpenAI. When someone on the team replies, the assistant pauses so the person can take over.",
      ],
      layers: [
        ["Customers on WhatsApp", "Business owners"],
        ["Next.js · knowledge and conversations", "Baileys · WhatsApp worker"],
        ["Supabase · shared database and job queue", "OpenAI API · replies based on business instructions"],
      ],
      scope: "Moeen.ai hasn’t launched publicly. Ticketing and bookings are built but switched off.",
    },
    electronex: {
      status: "Earlier project · 2024",
      summary: "A marketplace for new and used electronics with seller accounts, product listings and ratings.",
      work: [
        "I developed the marketplace with React and TypeScript on the front end and ASP.NET Core and PostgreSQL on the back end. I deployed the web interface on Vercel and the back end on Azure.",
      ],
      layers: [["Buyers", "Sellers"], ["React & TypeScript · Vercel"], ["ASP.NET Core · Azure", "PostgreSQL"]],
    },
  },
  jobs: {
    momah: {
      org: "Ministry of Municipalities and Housing",
      role: "SAP FI/CO & Oracle Support",
      period: "Jan 2025 – Present",
      work: [
        "I was selected to coordinate and develop our department’s AI initiatives. I work with colleagues to identify use cases, compare possible solutions and plan how we could implement them.",
        "I proposed an AI assistant inside the ERP interface and assessed the requirements and integration options. I also proposed using AI to track system changes and support requests.",
        "In a separate project, I built an integration between the ERP system and a support platform and coordinated testing and rollout to production.",
        "I troubleshoot SAP and Oracle transaction and access issues independently. I also manage about seven new change requests each month alongside the backlog. I gather requirements, coordinate with vendors and run user acceptance testing (UAT).",
      ],
    },
    pioneers: {
      org: "Pioneers.dev",
      role: "Business Owner | AI Solutions & Full-Stack Developer",
      period: "2024 – Present",
      work: [
        "I meet directly with clients to understand what they need, recommend a solution and agree on the scope. I design the architecture, develop the application, test it and manage deployment and delivery.",
        "I use AI coding assistants to speed up coding. I make the engineering decisions and review and test the implementation myself.",
      ],
    },
    almanara: {
      org: "Almanara Trading Co.",
      role: "Oracle System Support Coordinator",
      period: "Jul – Nov 2024",
      work: ["I investigated Oracle ERP issues, coordinated fixes with IT and managed user accounts, roles and permissions."],
    },
    mayyar: {
      org: "Mayyar United Catering Co.",
      role: "General Accountant",
      period: "Dec 2021 – Dec 2022",
      work: ["I wrote a Python script to automate ERP work, processed invoices and payments in Oracle, and reconciled accounts for over 150 suppliers. I found and corrected more than SAR 50,000 in accounting errors."],
    },
  },
  skills: [
    { title: "Applied AI", body: "I assess use cases and integrate language models into applications. I’m certified in agent development with SAP Joule Studio, prototype multi-agent workflows and have a working knowledge of LLM fine-tuning methods." },
    { title: "Software engineering", body: "I build web applications and REST APIs with TypeScript, Next.js, React, Node.js, C# and ASP.NET Core. I also work with Python, SQL, PostgreSQL and MongoDB." },
    { title: "Business analysis & delivery", body: "I work with users to define requirements, compare solutions and plan delivery. My background in SAP S/4HANA FI/CO and Oracle ERP helps me coordinate changes and acceptance testing with vendors and stakeholders." },
  ],
  qualifications: [
    { name: "SAP Certified - Joule Studio Developer (C_JSD)", org: "SAP", detail: "Building enterprise AI agents and automating workflows with SAP Business AI." },
    { name: "Applied AI and Data Science Program", org: "MIT Professional Education", period: "In progress", detail: "Coursework covers data analysis, machine learning, deep learning, generative and agentic AI, retrieval-augmented generation (RAG) and multi-agent workflows." },
    { name: "Full-Stack Development Bootcamp", org: "Saudi Digital Academy", period: "Aug – Nov 2024", detail: "I spent 520 hours building interfaces, back-end services and database-backed applications with C#, ASP.NET Core and React. I received the Best Final Project award." },
    { name: "SAP Young Professionals Program", org: "SAP Digital Skills Center", period: "Jul – Sep 2024", detail: "I studied how business processes fit together across departments in SAP S/4HANA, practiced consulting and stakeholder communication, and prepared for SAP certification." },
    { name: "Bachelor’s Degree in Accounting", org: "Imam Mohammad Ibn Saud Islamic University", period: "2018 – 2022", detail: "" },
  ],
  more: "Other certifications and training",
  other: [
    "SAP Certified Associate – Business Process Integration with SAP S/4HANA (TS410) · 94%",
    "SAP Certified Specialist – Implementation Consultant – SAP S/4HANA",
    "SOCPA VAT Specialist exam · Passed in December 2025",
    "Google Technical Support",
    "W3Schools C# Certification",
    "Tuwaiq Information Science and Quantum Computing Bootcamp",
  ],
  languages: "Arabic (native) and English (upper intermediate)",
};
