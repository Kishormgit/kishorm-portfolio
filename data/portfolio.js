export const profile = {
  name: "Kishor M",
  role: "Software Developer",
  location: "Kannur, Kerala",
  email: "kishormm718@gmail.com",
  github: "https://github.com/Kishormgit",
  linkedin: "https://www.linkedin.com/in/kishorm-m/",
  // Add your résumé PDF to public/, then set this to "/resume.pdf".
  resume: "/resume.pdf",
};

export const projects = [
  {
    id: "smcc",
    name: "Space Mission Control Center",
    category: "Data dashboard",
    theme: "space",
    image: "/projects/smcc.png",
    intro: "A spaceflight dashboard that turns launch schedules and pad locations into something you can explore.",
    tags: ["Next.js", "Tailwind CSS", "Launch Library 2", "React Leaflet"],
    goal: "Bring upcoming launch information, countdowns, and launch locations into one interface.",
    built: "Built the Next.js dashboard and connected the Launch Library 2 API. In the mission map, visitors can search by mission, provider, or rocket, then filter by location. Added upcoming-launch cards and countdowns.",
    challenge: "Leaflet expects browser APIs. Loading the map only on the client kept the rest of the Next.js page server-renderable.",
    demo: "https://www.smccspace.world/",
  },
  {
    id: "crm",
    name: "CRM Tickets Module",
    category: "Team project",
    theme: "crm",
    image: "/projects/crm.png",
    intro: "A ticket workspace with search, filters, pagination, and forms for managing incoming requests.",
    tags: ["Next.js", "RTK Query", "REST APIs"],
    goal: "Make it easier to find and manage tickets without leaving the list view.",
    built: "Worked on the ticket frontend and connected the list and update flows to the REST API with RTK Query. The interface includes search, status and priority filters, pagination, and add/edit drawers. The backend was handled by the backend team.",
    challenge: "Worked through inconsistent owner values from the API so the ticket list could handle them without assuming every value was a string.",
  },
  {
    id: "shopsphere",
    name: "ShopSphere",
    category: "E-commerce",
    theme: "shop",
    image: "/projects/shopshere.png",
    intro: "An online store with category browsing, individual product pages, and a shared shopping cart.",
    tags: ["Next.js", "React Context", "CSS Modules"],
    goal: "Build a straightforward shopping flow from browsing products to reviewing the cart.",
    built: "Created the catalog with category filtering, individual product pages with dynamic routes, and cart controls for adding, removing, and changing item quantities. Buy Now takes shoppers to the cart.",
    challenge: "Used React Context to keep the cart count and totals in sync across the navigation, product pages, and cart.",
    demo: "https://shopshere-next-js-page-router.vercel.app/",
    source: "https://github.com/Kishormgit/Shopshere-NextJs-App-Router",
  },
];

export const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI", "Framer Motion"],
    evidence: "Used across the launch dashboard, storefront, and React admin project.",
  },
  {
    title: "State, APIs & data visualization",
    items: ["Redux Toolkit", "RTK Query", "React Context", "Axios", "REST API integration", "Recharts", "React Leaflet"],
    evidence: "Used RTK Query for CRM tickets, React Context for the ShopSphere cart, and React Leaflet for the SMCC mission map.",
  },
  {
    title: "Backend & databases",
    items: ["Python", "Django", "REST API development", "SQL", "SQLite", "PostgreSQL", "MySQL"],
    evidence: "Built a Django student management project with create, read, update, and delete operations.",
  },
  {
    title: "Development tools",
    items: ["Git", "GitHub", "GitLab", "Postman", "Vercel", "Netlify", "VS Code"],
    evidence: "Used Git and GitHub for version control, Postman for API work, and Vercel for web deployments.",
  },
];

export const aiTools = [
  { name: "ChatGPT", usage: "Feature planning, step-by-step coding help, and debugging." },
  { name: "Claude", usage: "Code explanations and review." },
  { name: "Google Gemini", usage: "Technical explanations and exploring chatbot integration for the CRM project." },
  { name: "Google Antigravity", usage: "AI-assisted coding in the editor, including React practice projects." },
];

export const additionalSkills = [
  { title: "Currently learning", detail: "Angular fundamentals and exploring Hugging Face." },
  { title: "Additional skill", detail: "Advanced Excel." },
];
