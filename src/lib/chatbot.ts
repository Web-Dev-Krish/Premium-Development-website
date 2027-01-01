export type ChatRole = "bot" | "user"

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
}

export interface BotReply {
  text: string
  chips?: string[]
}

interface Rule {
  keys: string[]
  reply: BotReply
}

export const OPENING_MESSAGE: ChatMessage = {
  id: "seed",
  role: "bot",
  text:
    "Hey there! Welcome to DevSiy. We're a digital agency building web applications, React Native mobile apps, and custom websites.\n\nNeed to discuss a project or reach us directly? You can message or call Nitish at +91 9453965506 or email nitishwebdev@outlook.com.\n\nHow can we help you today?",
}

export const OPENING_CHIPS = [
  "WhatsApp & Call",
  "What do you build?",
  "Pricing & Estimates",
  "Tech stack",
]

const RULES: Rule[] = [
  {
    keys: ["whatsapp", "wa.me", "wa", "text on whatsapp", "chat on whatsapp"],
    reply: {
      text: "You can chat with Nitish directly on WhatsApp at +91 9453965506.\n\nClick the floating green WhatsApp button on the bottom-left of your screen, or use this direct link:\nhttps://wa.me/919453965506",
      chips: ["Email address", "What do you build?", "Pricing & Estimates"],
    },
  },
  {
    keys: ["email", "mail", "nitishwebdev", "outlook", "write email", "send email"],
    reply: {
      text: "You can email Nitish directly at nitishwebdev@outlook.com with your project brief, RFPs, or questions.\nWe typically respond within 2–4 hours with architecture advice or an estimate.",
      chips: ["WhatsApp & Call", "What do you build?", "Pricing & Estimates"],
    },
  },
  {
    keys: ["phone", "call", "number", "telephone", "mobile", "ring", "dial", "talk on phone"],
    reply: {
      text: "You can call or WhatsApp Nitish directly at +91 9453965506.\nWe're available to discuss requirements, project timelines, and architecture for your web or mobile app.",
      chips: ["WhatsApp & Call", "Email address", "Pricing & Estimates"],
    },
  },
  {
    keys: [
      "contact",
      "reach",
      "founder",
      "nitish",
      "human",
      "talk to human",
      "person",
      "representative",
      "hire",
      "sales",
      "speak with someone",
      "real person",
    ],
    reply: {
      text: "You can reach Nitish (Founder & Lead Engineer) directly:\n\n• Phone & WhatsApp: +91 9453965506\n• Email: nitishwebdev@outlook.com\n• Direct WhatsApp: https://wa.me/919453965506\n\nFeel free to call, text on WhatsApp, or send an email anytime!",
      chips: ["WhatsApp & Call", "What do you build?", "Pricing & Estimates"],
    },
  },
  {
    keys: ["hello", "hi", "hey", "yo", "good morning", "good afternoon", "sup", "hallo"],
    reply: {
      text: "Hello! Welcome to DevSiy. We help founders and businesses build high-performance web applications, React Native mobile apps, and websites.\n\nDirect contact: +91 9453965506 | nitishwebdev@outlook.com\n\nWhat can we help you with today?",
      chips: ["WhatsApp & Call", "What do you build?", "Pricing & Estimates", "Project timeline"],
    },
  },
  {
    keys: ["what do you do", "what do you build", "services", "who are you", "about devsiy", "agency", "product"],
    reply: {
      text: "DevSiy is a design and software engineering agency. We build:\n• High-performance Web Applications (React, Next.js, Node.js, PostgreSQL)\n• Cross-platform Mobile Apps (React Native for iOS and Android)\n• High-converting Websites & SaaS Backends\n\nEvery project includes clean code, 100% IP ownership, and agile milestone-based delivery.",
      chips: ["Pricing & Estimates", "Project timeline", "WhatsApp & Call", "Tech stack"],
    },
  },
  {
    keys: ["price", "pricing", "cost", "how much", "estimate", "quote", "budget"],
    reply: {
      text: "We work on transparent, fixed-price milestones with no hidden fees:\n• Websites: starting from $2,500 – $5,000 (4–7 weeks)\n• Web Applications: starting from $5,000 – $15,000 (8–12 weeks)\n• React Native Mobile Apps: starting from $6,000 – $18,000 (8–12 weeks)\n\nTry our interactive calculator on this page or message Nitish on WhatsApp (+91 9453965506) for an instant custom quote!",
      chips: ["WhatsApp & Call", "Project timeline", "Tech stack"],
    },
  },
  {
    keys: ["timeline", "how long", "how fast", "schedule", "weeks"],
    reply: {
      text: "Typical development timelines:\n• Websites: 4–7 weeks from kickoff to launch\n• Web apps: 8–12 weeks for production MVP\n• React Native apps: 8–12 weeks including App Store & Play Store review\n\nWe run 2-week agile sprints with regular interactive demos.",
      chips: ["Pricing & Estimates", "WhatsApp & Call", "Tech stack"],
    },
  },
  {
    keys: ["tech", "stack", "react", "native", "next", "node", "technology", "database"],
    reply: {
      text: "Our core engineering stack:\n• Frontend: React, Next.js, TypeScript, Tailwind CSS\n• Mobile: React Native, Expo, Android Studio, Xcode\n• Backend: Node.js, Express, PostgreSQL, Supabase\n• Cloud: AWS, Vercel, Docker, Stripe for payments\n\nEverything is modern, scalable, and fully documented.",
      chips: ["What do you build?", "Pricing & Estimates", "WhatsApp & Call"],
    },
  },
  {
    keys: ["mvp", "growth", "dedicated", "plan", "plans", "package", "engagement", "contract"],
    reply: {
      text: "We offer 3 flexible engagement models:\n• MVP Sprint: rapid 4-week launch for seed-stage startups\n• Growth Dedicated: 2-week agile sprints with full-stack team\n• Enterprise Custom: dedicated engineers, custom architecture, SLA\n\nReach Nitish at +91 9453965506 or nitishwebdev@outlook.com to discuss which plan fits your roadmap.",
      chips: ["WhatsApp & Call", "Pricing & Estimates", "Tech stack"],
    },
  },
  {
    keys: ["mobile", "react native", "ios", "android", "app store", "play store"],
    reply: {
      text: "We build native-performance iOS and Android mobile apps using React Native. One codebase, shared business logic, 60fps native gestures, and we handle store submission and approval from start to finish.",
      chips: ["Pricing & Estimates", "Project timeline", "WhatsApp & Call"],
    },
  },
  {
    keys: ["web", "website", "next.js", "frontend", "dashboard", "portal", "saas"],
    reply: {
      text: "We build high-converting marketing websites and complex web applications (dashboards, marketplaces, customer portals, SaaS platforms) using Next.js, React, and TypeScript.",
      chips: ["What do you build?", "Pricing & Estimates", "WhatsApp & Call"],
    },
  },
  {
    keys: ["process", "how do you work", "methodology", "sprints", "milestones"],
    reply: {
      text: "Our process follows 4 clear phases:\n1. Discover — scoping, requirements, and architecture\n2. Design — interactive Figma prototypes & design systems\n3. Build — agile 2-week development sprints with live staging\n4. Launch — production deployment, store releases, and warranty support.",
      chips: ["Project timeline", "Pricing & Estimates", "WhatsApp & Call"],
    },
  },
  {
    keys: ["ip", "ownership", "code", "github", "contract", "nda"],
    reply: {
      text: "You own 100% of the code, designs, and IP from day one. Everything is hosted in your private Git repository with full documentation, plus we sign mutual NDAs before kickoff.",
      chips: ["WhatsApp & Call", "Pricing & Estimates"],
    },
  },
  {
    keys: ["thank", "thanks", "cheers", "nice one", "great", "awesome", "perfect"],
    reply: {
      text: "You're very welcome! If you'd like to discuss a project, feel free to reach Nitish anytime:\n• WhatsApp / Call: +91 9453965506\n• Email: nitishwebdev@outlook.com",
      chips: ["WhatsApp & Call", "Pricing & Estimates", "What do you build?"],
    },
  },
  {
    keys: ["bye", "goodbye", "see you", "later", "cya"],
    reply: {
      text: "Have a wonderful day! Whenever you're ready to build your web app, React Native app, or website, message Nitish at +91 9453965506 or nitishwebdev@outlook.com.",
      chips: ["WhatsApp & Call", "Pricing & Estimates"],
    },
  },
]

const FALLBACK: BotReply = {
  text: "Have a specific project in mind? We build high-performance web applications, React Native mobile apps, and custom websites.\n\nReach Nitish directly on WhatsApp/Call at +91 9453965506 or email nitishwebdev@outlook.com to discuss your timeline, pricing, or tech stack!",
  chips: ["WhatsApp & Call", "What do you build?", "Pricing & Estimates"],
}

export function getBotReply(rawInput: string): BotReply {
  const input = ` ${rawInput.toLowerCase().replace(/[^a-z0-9\s'?.!-]/g, " ").replace(/\s+/g, " ")} `

  for (const rule of RULES) {
    for (const key of rule.keys) {
      if (input.includes(key)) return rule.reply
    }
  }

  return FALLBACK
}

export function typingDelay(text: string): number {
  return Math.min(1800, 420 + text.length * 8)
}
