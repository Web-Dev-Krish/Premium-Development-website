export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const LOGOS = [
  "NORTHWIND",
  "LUMEN&CO",
  "KAVANA",
  "ORBITAL",
  "FIELDNOTES",
  "HELIOS",
  "VERDA",
  "PLINTH",
  "ATLAS FREIGHT",
  "MERIDIAN",
]

export const METRICS = [
  { value: 50, suffix: "+", label: "Production web & mobile apps shipped" },
  { value: 99, suffix: "%", label: "On-time milestone delivery rate" },
  { value: 14, suffix: " days", label: "Average sprint to first clickable prototype" },
  { value: 4.9, suffix: "/5", label: "Client satisfaction across shipped projects", decimals: 1 },
]

export const CAPABILITIES = [
  {
    title: "Web Applications",
    body: "Modern React and Next.js platforms built for speed, conversion, and effortless user experiences.",
    tag: "Full-Stack",
  },
  {
    title: "Cross-Platform Mobile",
    body: "Native iOS and Android apps powered by React Native with shared business logic and smooth animations.",
    tag: "Mobile",
  },
  {
    title: "SaaS & API Architecture",
    body: "Scalable backends with Node.js, PostgreSQL, Stripe billing, and secure multi-tenant infrastructure.",
    tag: "Backend",
  },
  {
    title: "Agile 2-Week Sprints",
    body: "Rapid delivery with regular clickable prototypes, transparent progress, and 100% intellectual property ownership.",
    tag: "Process",
  },
]

export const STEPS = [
  {
    index: "01",
    title: "Discover & Scope",
    body: "We align on your product vision, target audience, technical architecture, and core user flows to build a focused milestone roadmap.",
    meta: "1–2 weeks",
  },
  {
    index: "02",
    title: "Design & Prototype",
    body: "We craft interactive wireframes and high-fidelity Figma prototypes so you can experience and refine every screen before development.",
    meta: "2–3 weeks",
  },
  {
    index: "03",
    title: "Build & Launch",
    body: "Clean, test-driven development in 2-week sprints with live demos. From web deployment to App Store & Google Play approval.",
    meta: "4–8 weeks",
  },
]

export interface Plan {
  name: string
  monthly: number
  yearly: number
  blurb: string
  conversations: string
  features: string[]
  featured: boolean
  cta: string
}

export const PLANS: Plan[] = [
  {
    name: "Website Sprint",
    monthly: 2999,
    yearly: 2499,
    blurb: "High-converting marketing website optimized for SEO and speed.",
    conversations: "4–7 weeks delivery",
    features: ["Responsive design (mobile & desktop)", "Next.js & Tailwind CSS", "SEO & Core Web Vitals optimization", "CMS integration & analytics"],
    featured: false,
    cta: "Start website",
  },
  {
    name: "Web Application",
    monthly: 6999,
    yearly: 5999,
    blurb: "Full-stack scalable web platform with custom backend and DB.",
    conversations: "8–12 weeks delivery",
    features: [
      "Custom React / Next.js frontend",
      "Node.js & PostgreSQL backend",
      "Authentication & user roles",
      "Payment & API integrations",
      "Staging demos every 2 weeks",
    ],
    featured: true,
    cta: "Build web app",
  },
  {
    name: "React Native Mobile",
    monthly: 8999,
    yearly: 7999,
    blurb: "Cross-platform iOS and Android app from a single codebase.",
    conversations: "8–12 weeks delivery",
    features: [
      "Native performance on iOS & Android",
      "Offline sync & push notifications",
      "App Store & Google Play publishing",
      "Dedicated senior engineers",
      "30-day post-launch warranty",
    ],
    featured: false,
    cta: "Launch mobile app",
  },
]

export const TESTIMONIALS = [
  {
    quote:
      "DevSiy engineered our cross-platform React Native app from Figma to App Store launch in 10 weeks. World-class speed and craftsmanship.",
    name: "Aisha Rahman",
    role: "Founder, Fieldnotes",
    initials: "AR",
  },
  {
    quote:
      "They built our full-stack SaaS web app with Next.js and PostgreSQL. Clean code, modular architecture, and delivered right on budget.",
    name: "Tomas Verhoeven",
    role: "COO, Atlas Freight",
    initials: "TV",
  },
  {
    quote:
      "Our new web application converted 45% better on day one. DevSiy operated like our own senior engineering team.",
    name: "Priya Nandakumar",
    role: "VP Product, Verda",
    initials: "PN",
  },
]

export const FAQS = [
  {
    q: "What services and technologies do you specialize in?",
    a: "We engineer web applications (React, Next.js), cross-platform mobile apps (React Native for iOS & Android), and custom SaaS backends (Node.js, PostgreSQL).",
  },
  {
    q: "How long does a typical project take to design and build?",
    a: "Websites launch in 4–7 weeks. Web applications and React Native mobile apps launch in 8–12 weeks, delivered in 2-week agile sprints with live demos.",
  },
  {
    q: "Do we own the full source code and intellectual property?",
    a: "Yes, 100%. All source code, Figma designs, Git repositories, and IP belong to you from day one with full documentation.",
  },
  {
    q: "How is pricing structured?",
    a: "Fixed-price milestone billing with clear deliverables and zero hidden fees. You can model your custom estimate in our calculator above.",
  },
  {
    q: "Can you handle App Store and Google Play submissions?",
    a: "Yes. We manage certificates, store guidelines, build submission, and approvals for both iOS App Store and Google Play.",
  },
  {
    q: "Do you provide support and maintenance after launch?",
    a: "Every project includes 30 days of free post-launch monitoring and bug fixes, with optional monthly retainers thereafter.",
  },
]
