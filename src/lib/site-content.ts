import { Code2, Cloud, BrainCircuit, PenTool } from "lucide-react";

export const services = [
  {
    id: "product-engineering",
    title: "Product engineering",
    icon: Code2,
    summary: "From first idea to your next million users. Build products made for the real world.",
    detail:
      "Turn an ambitious idea into a dependable digital product. Bring strategy, frontend, backend, and quality engineering together to create software that is ready to evolve with your business.",
    capabilities: [
      "Web & mobile development",
      "Platform architecture",
      "Quality engineering",
      "MVP development",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    icon: Cloud,
    summary: "Scale with confidence. Cloud-native infrastructure that works as hard as you do.",
    detail:
      "Create a reliable foundation for growth with cloud-native architecture, automated delivery, and infrastructure that is easier to operate. Focus on shipping meaningful improvements, not fighting your platform.",
    capabilities: [
      "Cloud modernization",
      "Kubernetes",
      "CI/CD automation",
      "Infrastructure as code",
    ],
  },
  {
    id: "data-ai",
    title: "Data & AI",
    icon: BrainCircuit,
    summary: "Make your data matter. Unlock smarter decisions and new possibilities with AI.",
    detail:
      "Connect your data to useful business outcomes. Explore practical AI opportunities, design dependable data pipelines, and bring intelligent experiences into your products with responsible evaluation and human oversight.",
    capabilities: ["Generative AI", "Data engineering", "Machine learning", "AI integrations"],
  },
  {
    id: "experience-design",
    title: "Experience design",
    icon: PenTool,
    summary: "Thoughtfully designed. Intuitive digital experiences people love to come back to.",
    detail:
      "Build clarity into every interaction. Combine discovery, research, and considered visual design to turn complicated journeys into accessible, intuitive product experiences.",
    capabilities: ["User research", "UI/UX design", "Design systems", "Interactive prototyping"],
  },
];

export const businessSizes = [
  "Just me / freelancer",
  "Small business (1–50 people)",
  "Growing business (51–200 people)",
  "Larger / enterprise",
  "Not sure yet",
];

export const clientCountries = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Australia",
  "Canada",
  "Germany",
  "Other",
];

export const budgetRanges = [
  "Not sure yet",
  "Under ₹25,000 (~$300)",
  "₹25,000–₹75,000 (~$300–$900)",
  "₹75,000–₹2,00,000 (~$900–$2,500)",
  "Above ₹2,00,000 (~$2,500+)",
];

export const timelines = ["ASAP", "Within a month", "1–3 months", "Flexible / exploring"];

export const projects = [
  {
    id: "jaipur-grocery-ordering",
    title: "FreshDaily Kirana — WhatsApp ordering site",
    location: "Jaipur, India",
    clientType: "Small business",
    category: "Business website",
    summary:
      "A neighbourhood grocery store needed online orders without a complex app. We built a fast catalogue site with WhatsApp checkout.",
    results: ["WhatsApp orders in 2 weeks", "300+ products online", "Zero staff training needed"],
    tags: ["Website", "WhatsApp orders", "Catalogue"],
  },
  {
    id: "mumbai-clinic-bookings",
    title: "SmileCare Clinic — bookings & reminders",
    location: "Mumbai, India",
    clientType: "Small business",
    category: "Bookings",
    summary:
      "A dental clinic was losing calls during hours. We added online slots, reminders, and a simple fee list patients trust.",
    results: ["40% fewer missed calls", "Online slots live", "Patient list growth"],
    tags: ["Bookings", "Reminders", "Website"],
  },
  {
    id: "delhi-boutique-store",
    title: "Meher Boutique — online store with UPI",
    location: "Delhi, India",
    clientType: "Small business",
    category: "Online store",
    summary:
      "A boutique selling on Instagram needed its own store. We built browsing, UPI payments, and easy size / order updates.",
    results: ["UPI payments live", "Instagram to store", "Repeat buyers up"],
    tags: ["E-commerce", "UPI", "Catalogue"],
  },
  {
    id: "london-cafe-reservations",
    title: "Harlow & Bean — café reservations",
    location: "London, UK",
    clientType: "Small business",
    category: "Business website",
    summary:
      "A café wanted fewer no-shows and clearer menus. We built reservations, menu updates, and reviews in one place.",
    results: ["Tables bookable online", "Menu updates in minutes", "Weekend footfall up"],
    tags: ["Reservations", "Website", "Reviews"],
  },
  {
    id: "dubai-services-marketplace",
    title: "FixPoint — home services booking",
    location: "Dubai, UAE",
    clientType: "Startup",
    category: "Product engineering",
    summary:
      "A new services startup needed bookings, provider tracking, and payments. We shipped an MVP they could test in weeks.",
    results: ["MVP in 6 weeks", "Payments integrated", "Provider dashboard"],
    tags: ["MVP", "Bookings", "Payments"],
  },
  {
    id: "us-analytics-dashboard",
    title: "Northbeam Analytics — customer dashboard",
    location: "Austin, US",
    clientType: "Growing business",
    category: "Data & AI",
    summary:
      "A B2B team drowned in spreadsheets. We built a dashboard with clear charts, exports, and role-based access.",
    results: ["Reports in seconds", "Exportable insights", "Team-wide adoption"],
    tags: ["Dashboard", "Data", "Cloud"],
  },
  {
    id: "pune-ai-shop-assistant",
    title: "Sharma Electronics — AI WhatsApp assistant",
    location: "Pune, India",
    clientType: "Small business",
    category: "Data & AI",
    summary:
      "A busy electronics shop got the same price and stock questions daily. We added a Hindi/English AI assistant that answers from the catalogue and drafts WhatsApp orders for staff to confirm.",
    results: ["Replies in seconds", "Staff confirms orders", "Fewer missed chats"],
    tags: ["AI chat", "WhatsApp", "Hindi/English"],
  },
  {
    id: "ahmedabad-ai-catalogue",
    title: "Vastra Textiles — AI catalogue search",
    location: "Ahmedabad, India",
    clientType: "Small business",
    category: "Data & AI",
    summary:
      "Thousands of fabric photos with inconsistent names. We added AI tagging and plain-language search so staff and buyers find items fast.",
    results: ["Search by description", "Auto-tagged photos", "Faster quotes"],
    tags: ["Generative AI", "Search", "Catalogue"],
  },
  {
    id: "singapore-ai-support",
    title: "Loopwork — AI support triage",
    location: "Singapore",
    clientType: "Startup",
    category: "Data & AI",
    summary:
      "A SaaS startup faced a flood of support mail. We added AI triage and draft replies with human approval, plus a searchable help base.",
    results: ["Faster first replies", "Human approves all", "Fewer repeats"],
    tags: ["AI support", "Automation", "Human review"],
  },
];

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Velqis` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Velqis` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
