export interface CurrencyConfig {
  symbol: string
  locale: string
  rate: number
}

export type CurrencyCode = "USD" | "INR"

export interface Scope {
  id: string
  name: string
  note: string
  mult: number
}

export interface Service {
  id: string
  name: string
  note: string
  price: number
  tiers: Record<string, string[]>
}

export interface Addon {
  id: string
  name: string
  note: string
  price: number
  applies: string[]
  from?: Record<string, string>
}

const ALL_SERVICES = ["web", "mobile", "saas"]

export const CALCULATOR_CONFIG = {
  currencies: {
    USD: { symbol: "$", locale: "en-US", rate: 1 },
    INR: { symbol: "₹", locale: "en-IN", rate: 92 },
  } as Record<CurrencyCode, CurrencyConfig>,
  rangePercent: 10,
  cta: { label: "Book a free strategy call", href: "" },
  scopes: [
    {
      id: "s1",
      name: "Starter",
      note: "MVP / Basic. Proves your idea and gets you to launch.",
      mult: 1.0,
    },
    {
      id: "s2",
      name: "Growing",
      note: "Standard. Built for steady growth and more users.",
      mult: 1.3,
    },
    {
      id: "s3",
      name: "Enterprise",
      note: "Highly scalable. Heavy traffic, large teams, high reliability.",
      mult: 1.7,
    },
  ] as Scope[],
  services: [
    {
      id: "web",
      name: "Web Application",
      note: "Runs in any browser",
      price: 2397,
      tiers: {
        s1: [
          "Responsive design for phone and desktop",
          "Up to 5 core pages",
          "Contact or lead form",
          "Basic SEO and fast loading",
          "Hosting setup and launch",
          "30 days of bug-fix support",
        ],
        s2: [
          "Up to 15 pages",
          "Email notifications",
          "Analytics and reporting",
          "Performance tuning",
          "60 days of support",
        ],
        s3: [
          "Unlimited pages and user roles",
          "Advanced security and backups",
          "Load-tested for high traffic",
          "Priority support and SLA",
        ],
      },
    },
    {
      id: "mobile",
      name: "Mobile App",
      note: "iPhone and Android",
      price: 3997,
      tiers: {
        s1: [
          "iPhone and Android from one codebase",
          "Up to 5 core screens",
          "Clean, modern design",
          "App Store and Play Store submission",
          "30 days of bug-fix support",
        ],
        s2: [
          "Up to 15 screens",
          "Email and in-app notifications",
          "Analytics and crash reporting",
          "60 days of support",
        ],
        s3: [
          "Unlimited screens and user roles",
          "Advanced security and backups",
          "Load-tested for high traffic",
          "Priority support and SLA",
        ],
      },
    },
    {
      id: "saas",
      name: "SaaS / Custom Software",
      note: "Subscription product or bespoke tool",
      price: 6397,
      tiers: {
        s1: [
          "Core product with one main workflow",
          "Simple dashboard",
          "Secure cloud hosting",
          "Basic reporting",
          "30 days of bug-fix support",
        ],
        s2: [
          "Multiple user roles and teams",
          "Email notifications",
          "Analytics and reporting",
          "60 days of support",
        ],
        s3: [
          "Scalable cloud setup",
          "Advanced security and audit log",
          "Load-tested for high traffic",
          "Priority support and SLA",
        ],
      },
    },
  ] as Service[],
  addons: [
    {
      id: "auth",
      name: "Login & sign up",
      note: "Secure accounts for your users",
      price: 797,
      applies: ALL_SERVICES,
      from: { web: "s2", mobile: "s2", saas: "s2" },
    },
    {
      id: "pay",
      name: "Payment gateway",
      note: "Sell and take card payments",
      price: 1197,
      applies: ALL_SERVICES,
      from: { web: "s2", mobile: "s2", saas: "s2" },
    },
    {
      id: "admin",
      name: "Admin dashboard (CMS)",
      note: "Your team manages content, no developer",
      price: 957,
      applies: ALL_SERVICES,
      from: { web: "s2", mobile: "s2", saas: "s2" },
    },
    {
      id: "push",
      name: "Push notifications",
      note: "Alerts straight to phones",
      price: 647,
      applies: ["mobile", "saas"],
      from: { mobile: "s2" },
    },
    {
      id: "offline",
      name: "Offline mode",
      note: "Keeps working without internet",
      price: 797,
      applies: ["web", "mobile"],
      from: { mobile: "s3" },
    },
    {
      id: "tenant",
      name: "Multi-company support",
      note: "Many companies, private data each",
      price: 1997,
      applies: ALL_SERVICES,
      from: { saas: "s3" },
    },
    {
      id: "subs",
      name: "Subscription billing",
      note: "Monthly or yearly plans for customers",
      price: 1437,
      applies: ALL_SERVICES,
      from: { saas: "s3" },
    },
    {
      id: "connect",
      name: "Connect your tools",
      note: "CRM, email, spreadsheets and more",
      price: 957,
      applies: ALL_SERVICES,
      from: { web: "s3", mobile: "s3", saas: "s3" },
    },
    {
      id: "ai",
      name: "AI assistant inside",
      note: "Smart helper trained on your content",
      price: 1597,
      applies: ALL_SERVICES,
    },
  ] as Addon[],
}
