import { useState, useId, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Check,
  Clock,
  Globe,
  AppWindow,
  Smartphone,
  LayoutGrid,
  X,
  Lock,
  Download,
} from "lucide-react"

/* ------------------------------------------------------------------ Types */

type ProductType = "website" | "webapp" | "mobile"

interface ProductData {
  label: string
  noun: string
  total: string
  durations: [string, string, string, string]
  domain: string
  platform: string
  file: string
  descriptions: [string, string, string, string]
  deliverables: [string[], string[], string[], string[]]
}

const PRODUCTS: Record<ProductType, ProductData> = {
  website: {
    label: "Website",
    noun: "website",
    total: "4–7 weeks",
    durations: ["3–5 days", "1–2 weeks", "2–3 weeks", "2–3 days"],
    domain: "your-next-big-thing.com",
    platform: '"web"',
    file: "your-next-website.tsx",
    descriptions: [
      "We define brand objectives, site architecture, and conversion goals into a clear project roadmap.",
      "We design responsive wireframes and interactive Figma prototypes, locking in UX before writing code.",
      "We develop with Next.js and Tailwind CSS, integrating CMS, SEO foundations, and cross-device testing.",
      "Domain setup, performance audits, production launch, and 30-day warranty monitoring.",
    ],
    deliverables: [
      ["Brand, audience & business goals", "Content structure & key user journeys", "A clear scope, roadmap & estimate"],
      ["Sitemap & responsive wireframes", "A visual language that feels like you", "Clickable prototypes, shaped by feedback"],
      ["Fast, responsive development", "Content, integrations & SEO foundations", "Cross-browser testing & quality checks"],
      ["A smooth, managed go-live", "Handover, documentation & training", "Ongoing support & room to grow"],
    ],
  },
  webapp: {
    label: "Web app",
    noun: "web app",
    total: "8–12 weeks",
    durations: ["1–2 weeks", "2–3 weeks", "4–6 weeks", "1 week"],
    domain: "your-next-big-thing.app",
    platform: '"web"',
    file: "your-next-big-thing.tsx",
    descriptions: ["", "", "", ""],
    deliverables: [
      ["Product goals & audience insights", "Feature priorities & user journeys", "A clear scope, roadmap & estimate"],
      ["User flows & interactive wireframes", "An intuitive, consistent design system", "Clickable prototypes, shaped by feedback"],
      ["Clean, scalable development", "Regular demos & transparent progress", "Real-device testing & quality checks"],
      ["Deployment & launch-day monitoring", "Handover, documentation & training", "Ongoing support & room to grow"],
    ],
  },
  mobile: {
    label: "Mobile app",
    noun: "mobile app",
    total: "9–13 weeks",
    durations: ["1–2 weeks", "2–3 weeks", "5–7 weeks", "1 week"],
    domain: "Ready for iOS & Android",
    platform: '"iOS + Android"',
    file: "your-next-big-app.tsx",
    descriptions: [
      "We map mobile workflows, native capabilities, platform guidelines, and MVP scope for iOS & Android.",
      "We design native gestures, navigation patterns, and component systems in interactive prototypes.",
      "We engineer cross-platform React Native code with weekly device test builds and push notifications.",
      "Complete App Store and Google Play submissions, store approvals, crash monitoring, and warranty.",
    ],
    deliverables: [
      ["User needs & platform strategy", "Core features & app user journeys", "A clear scope, roadmap & estimate"],
      ["Screen flows & native interactions", "A cohesive, accessible interface", "A tappable prototype you can explore"],
      ["Smooth iOS & Android experiences", "Regular demos & transparent progress", "Real-device testing & quality checks"],
      ["App Store & Google Play submission", "Release monitoring & a full handover", "Ongoing support & future updates"],
    ],
  },
}

const STAGES = [
  { name: "Discover", sub: "Find the right direction", phase: "DISCOVER & ALIGN", heading: ["Good questions.", "Great foundations."] },
  { name: "Design", sub: "Make it feel like you", phase: "DESIGN & COLLABORATE", heading: ["Thoughtful design.", "Nothing left to guess."] },
  { name: "Build", sub: "Bring every detail to life", phase: "DEVELOP & REFINE", heading: ["Built with care.", "Made to go further."] },
  { name: "Launch", sub: "Go live. Keep growing.", phase: "LAUNCH & GROW", heading: ["A confident launch.", "A partner beyond it."] },
]

export default function HowItWorks() {
  const [productType, setProductType] = useState<ProductType>("webapp")
  const [activeStep, setActiveStep] = useState<number>(0)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [modalView, setModalView] = useState<"form" | "result">("form")

  // Form states
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [briefProduct, setBriefProduct] = useState<ProductType>("webapp")
  const [idea, setIdea] = useState("")
  const [briefText, setBriefText] = useState("")
  const [downloadStatus, setDownloadStatus] = useState("")

  const activeProduct = PRODUCTS[productType]
  const activeStage = STAGES[activeStep]
  const formId = useId()

  const handleNextStep = () => {
    if (activeStep === 3) {
      setBriefProduct(productType)
      setModalView("form")
      setIsModalOpen(true)
    } else {
      setActiveStep((prev) => prev + 1)
    }
  }

  const handleOpenModal = () => {
    setBriefProduct(productType)
    setModalView("form")
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || idea.trim().length < 10) return

    const selectedProd = PRODUCTS[briefProduct]
    const generatedBrief = [
      "MY PROJECT BRIEF",
      "================",
      "",
      `Prepared: ${new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Project type: ${selectedProd.label}`,
      "",
      "THE IDEA",
      idea.trim(),
      "",
      "A POSSIBLE PATH FORWARD",
      ...STAGES.map((s, idx) =>
        `${idx + 1}. ${s.name} (${selectedProd.durations[idx]})\n   ${selectedProd.deliverables[idx].join("\n   ")}`
      ),
      "",
      `Indicative project timeline: ${selectedProd.total}.`,
      "Actual scope, schedule, pricing, and deliverables should be agreed with your development team.",
      "",
      "NEXT STEP",
      "Share this brief with your development team to start a discovery conversation.",
      "",
      "This brief was generated locally. No information has been submitted.",
    ].join("\n")

    setBriefText(generatedBrief)
    setDownloadStatus("")
    setModalView("result")
  }

  const handleDownloadBrief = () => {
    if (!briefText) return
    const blob = new Blob([briefText], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "my-project-brief.txt"
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setDownloadStatus("Download started. Your first conversation is one step closer.")
  }

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isModalOpen) {
        setIsModalOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isModalOpen])

  return (
    <section id="how" className="relative border-y border-[#dfe4d8] bg-[#f7f8f3] text-[#263b30] py-16 sm:py-24 antialiased overflow-hidden">
      <div className="mx-auto w-full max-w-[1184px] px-5 sm:px-8 lg:px-12">
        {/* ===================== Header Intro ===================== */}
        <header className="grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_1fr] md:items-end mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-4 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#628449]">
              <Sparkles className="h-4 w-4 text-[#628449]" />
              <span>How It Works</span>
            </div>
            <h2 className="text-[clamp(2.3rem,5vw,3.75rem)] font-[550] leading-[1.08] tracking-[-0.04em] text-[#263b30]">
              You bring the idea.
              <br />
              We bring it{" "}
              <span className="relative inline-block font-display italic font-normal text-[#577547] pr-2">
                to life.
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[7px] -rotate-2 rounded-full bg-[#e0ebcc] -z-10"
                />
              </span>
            </h2>
          </div>

          <div className="md:pb-1">
            {/* Product Switch Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#e4e8de] bg-[#eceedf]/50 backdrop-blur-sm"
              role="group"
              aria-label="Choose your project type"
            >
              <button
                type="button"
                onClick={() => setProductType("website")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 sm:px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                  productType === "website"
                    ? "bg-white text-[#284734] shadow-[0_2px_5px_rgba(38,59,48,0.08),0_0_0_1px_rgba(38,59,48,0.04)]"
                    : "text-[#73806d] hover:text-[#263b30]"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Website</span>
              </button>

              <button
                type="button"
                onClick={() => setProductType("webapp")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 sm:px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                  productType === "webapp"
                    ? "bg-white text-[#284734] shadow-[0_2px_5px_rgba(38,59,48,0.08),0_0_0_1px_rgba(38,59,48,0.04)]"
                    : "text-[#73806d] hover:text-[#263b30]"
                }`}
              >
                <AppWindow className="h-3.5 w-3.5" />
                <span>Web app</span>
              </button>

              <button
                type="button"
                onClick={() => setProductType("mobile")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 sm:px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                  productType === "mobile"
                    ? "bg-white text-[#284734] shadow-[0_2px_5px_rgba(38,59,48,0.08),0_0_0_1px_rgba(38,59,48,0.04)]"
                    : "text-[#73806d] hover:text-[#263b30]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile app</span>
              </button>
            </div>

            {/* Typical Timeline Pill */}
            <div className="flex items-center gap-1.5 mt-3 text-[10.5px] sm:text-[11px] text-[#92998b]">
              <Clock className="h-3 w-3 shrink-0" />
              <span>
                Typical timeline: <strong className="font-semibold text-[#6c7c62]">{activeProduct.total}</strong> · tailored to your scope
              </span>
            </div>
          </div>
        </header>

        {/* ===================== 4 Step Navigation Cards ===================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-5" role="tablist" aria-label="Our development process">
          {STAGES.map((stage, idx) => {
            const isSelected = activeStep === idx
            return (
              <button
                key={stage.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStep(idx)}
                className={`group flex items-center justify-between min-h-[76px] sm:min-h-[86px] p-3 sm:p-4 rounded-xl border text-left transition-all duration-200 ${
                  isSelected
                    ? "bg-[#284734] border-[#284734] text-white shadow-sm"
                    : "border-[#dfe4d8] bg-white/70 hover:bg-white hover:border-[#c4cfb9] hover:-translate-y-0.5 text-[#263b30]"
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${
                      isSelected
                        ? "border-[#def0bc] bg-[#def0bc] text-[#284734]"
                        : "border-[#d7dfcf] bg-transparent text-[#809073] group-hover:border-[#809073]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[13px] sm:text-[14px] font-semibold tracking-[-0.01em]">
                      {stage.name}
                    </strong>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 shrink-0 hidden sm:block transition-transform duration-200 ${
                    isSelected ? "text-[#ddecce]" : "text-[#a1ad97] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* ===================== Detail Card ===================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl border border-[#dfe4d8] bg-white shadow-[0_5px_20px_rgba(38,59,48,0.04)] overflow-hidden min-h-[440px]">
          {/* Left Column: Stage Copy & Deliverables */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
            <div>
              {/* Stage phase & duration */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#728764]">
                  {activeStage.phase}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#f2f5ed] px-2 py-1 text-[9.5px] font-medium text-[#7b886f]">
                  <Clock className="h-2.5 w-2.5" />
                  <span>{activeProduct.durations[activeStep]}</span>
                </span>
              </div>

              {/* Heading */}
              <h3 className="mt-5 text-[24px] sm:text-[30px] lg:text-[32px] font-[550] leading-[1.17] tracking-[-0.035em] text-[#263b30]">
                {activeStage.heading[0]}
                <br />
                {activeStage.heading[1]}
              </h3>

              {/* Description */}
              <p className="mt-3.5 text-[13px] sm:text-[13.5px] leading-relaxed text-[#828a7c] max-w-[420px]">
                {activeProduct.descriptions[activeStep]}
              </p>

              {/* Deliverables Checklist */}
              <ul className="mt-6 space-y-2.5">
                {activeProduct.deliverables[activeStep].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-[12px] sm:text-[12.5px] text-[#607055]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eef4e5] text-[#739451]">
                      <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Handcrafted Product Illustrations */}
          <div className="relative border-t md:border-t-0 md:border-l border-[#dfe4d8] bg-[#edf1e7] min-h-[350px] sm:min-h-[400px] overflow-hidden flex flex-col justify-between p-5 sm:p-6 isolate">
            {/* Background Radial Dots & Rings */}
            <div
              className="pointer-events-none absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(#b7c4a8_1px,transparent_1px)] [background-size:18px_18px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-[340px] w-[340px] rounded-full border border-[#dce5d1] -z-10"
              aria-hidden="true"
            >
              <div className="absolute inset-6 rounded-full border border-[#dce5d1]" />
            </div>

            {/* Dynamic Stage Scene */}
            <div className="relative w-full flex-1 flex items-center justify-center py-4">
              <AnimatePresence mode="wait">
                {/* ----------------- Scene 0: Discover Blueprint ----------------- */}
                {activeStep === 0 && (
                  <motion.div
                    key={`scene-0-${productType}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full max-w-[320px]"
                  >
                    {/* Paper card */}
                    <div className="relative rounded-xl border border-[#dbe1d3] bg-white p-5 shadow-[0_13px_24px_rgba(44,71,42,0.05)] -rotate-3 transition-transform hover:rotate-0">
                      <div className="flex items-center gap-1.5 text-[8.5px] font-bold tracking-[0.14em] text-[#7e8c72] uppercase border-b border-[#f0f3eb] pb-2.5">
                        <LayoutGrid className="h-3 w-3 text-[#547444]" />
                        <span>PROJECT BLUEPRINT</span>
                        <span className="ml-auto text-[14px] leading-none tracking-widest text-[#a6b29d]">···</span>
                      </div>

                      <h4 className="mt-3.5 text-[20px] font-semibold tracking-[-0.03em] leading-tight text-[#263b30]">
                        Your idea, mapped.
                      </h4>
                      <p className="mt-0.5 text-[10px] text-[#98a08e]">
                        The start of your next <span className="font-medium text-[#577547]">{activeProduct.noun}</span>.
                      </p>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#e1e8d8] bg-[#f4f7ef] text-[#769558]">
                            <Check className="h-3 w-3 stroke-[2]" />
                          </span>
                          <div>
                            <strong className="block text-[11px] font-semibold text-[#5c7050]">Your vision, defined</strong>
                            <small className="block text-[8.5px] text-[#9aa48e]">Goals, audience &amp; the bigger picture</small>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#e1e8d8] bg-[#f4f7ef] text-[#769558]">
                            <Check className="h-3 w-3 stroke-[2]" />
                          </span>
                          <div>
                            <strong className="block text-[11px] font-semibold text-[#5c7050]">The right things, first</strong>
                            <small className="block text-[8.5px] text-[#9aa48e]">Thoughtful priorities. A focused scope.</small>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#e1e8d8] bg-[#f4f7ef] text-[#769558]">
                            <Check className="h-3 w-3 stroke-[2]" />
                          </span>
                          <div>
                            <strong className="block text-[11px] font-semibold text-[#5c7050]">A way forward</strong>
                            <small className="block text-[8.5px] text-[#9aa48e]">Clear milestones, from here to launch</small>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sticky Note */}
                    <div className="absolute -top-3 -right-3 sm:-right-4 w-[118px] rounded-md border border-[#d7e7ba] bg-[#e2efc6] p-3 shadow-md rotate-6 text-[10.5px] font-medium text-[#2d4624] leading-snug">
                      <Sparkles className="h-3.5 w-3.5 text-[#6b8c47] mb-1" />
                      Good questions.<br />Better outcomes.
                    </div>

                    {/* Floating Proof Badge */}
                    <div className="absolute -bottom-2 right-2 hidden sm:flex items-center gap-2 rounded-lg border border-[#dfe6d6] bg-white px-3 py-1.5 text-[9.5px] font-medium text-[#627454] shadow-sm rotate-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8aaf60] ring-4 ring-[#f0f6e7]" />
                      Clarity before code.
                    </div>
                  </motion.div>
                )}

                {/* ----------------- Scene 1: Design Window ----------------- */}
                {activeStep === 1 && (
                  <motion.div
                    key={`scene-1-${productType}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full max-w-[340px]"
                  >
                    {productType === "mobile" ? (
                      /* Mobile Phone Frame */
                      <div className="mx-auto w-[184px] rounded-[26px] border-[5px] border-[#354d3b] bg-white shadow-xl overflow-hidden -rotate-2">
                        <div className="h-5 bg-[#354d3b] flex items-center justify-center">
                          <span className="h-1 w-10 rounded-full bg-[#4e6b54]" />
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between text-[8px] font-semibold text-[#577547] pb-2 border-b border-[#f0f3eb]">
                            <span>your brand</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#8caf66]" />
                          </div>
                          <div className="mt-2.5 rounded-lg bg-[#2d4a36] p-3 text-white">
                            <span className="text-[6px] tracking-wider uppercase text-[#b3cea0] font-mono">ALL YOU</span>
                            <h5 className="mt-1 text-[13px] font-semibold leading-tight">Made for what’s next.</h5>
                            <span className="mt-2 inline-flex items-center gap-1 rounded bg-[#dcefbb] px-2 py-0.5 text-[6px] font-bold text-[#3f5b2e]">
                              Explore <ArrowUpRight className="h-2 w-2" />
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 mt-2.5">
                            <div className="h-7 rounded border border-[#e7ebdf] bg-[#f5f7f0]" />
                            <div className="h-7 rounded border border-[#e7ebdf] bg-[#f5f7f0]" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Desktop Window Frame */
                      <div className="rounded-xl border border-[#d9e1d0] bg-white shadow-xl overflow-hidden -rotate-2">
                        <div className="flex items-center justify-between h-7 px-3 border-b border-[#e9ede4] bg-[#fbfcf9] text-[8px] text-[#9aa38f]">
                          <div className="flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f56]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ffbd2e]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#27ca40]" />
                          </div>
                          <span className="font-mono text-[7.5px]">Your {activeProduct.noun}, taking shape</span>
                          <span className="w-6" />
                        </div>
                        <div className="p-3.5">
                          <div className="flex items-center justify-between text-[9px] font-semibold text-[#577547]">
                            <div className="flex items-center gap-1">
                              <Sparkles className="h-3 w-3 text-[#547444]" />
                              <span>your brand</span>
                            </div>
                            <div className="flex gap-1">
                              <span className="h-1 w-4 rounded-full bg-[#e1e7d9]" />
                              <span className="h-1 w-4 rounded-full bg-[#e1e7d9]" />
                            </div>
                          </div>
                          <div className="relative mt-2.5 rounded-lg bg-[#2d4a36] p-3.5 text-white overflow-hidden">
                            <div className="pointer-events-none absolute -right-4 -bottom-4 h-20 w-20 rounded-full border-[12px] border-[#c9e7a1]/15" />
                            <span className="text-[7px] font-bold uppercase tracking-wider text-[#b3cea0] font-mono">
                              A LITTLE DIFFERENT. ALL YOU.
                            </span>
                            <h5 className="mt-1 text-[17px] font-semibold leading-tight tracking-tight text-[#f6f9ee]">
                              Made for<br />what’s next.
                            </h5>
                            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded bg-[#dcefbb] px-2.5 py-1 text-[7px] font-bold text-[#3f5b2e]">
                              Let’s get started <ArrowUpRight className="h-2.5 w-2.5" />
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 mt-2.5">
                            <div className="h-6 rounded border border-[#e7ebdf] bg-[#f5f7f0]" />
                            <div className="h-6 rounded border border-[#e7ebdf] bg-[#f5f7f0]" />
                            <div className="h-6 rounded border border-[#e7ebdf] bg-[#f5f7f0]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Feedback Comment Badge */}
                    <div className="absolute -top-3 right-0 rounded-lg rounded-bl-none border border-[#e2e6da] bg-white px-2.5 py-1.5 text-[9.5px] font-medium text-[#263b30] shadow-sm rotate-3">
                      <span className="text-[#72994f] mr-1">✓</span>Now this feels like us.
                    </div>

                    {/* User Cursor */}
                    <div className="absolute -bottom-2 right-10 flex items-center gap-1 text-[#786c91] -rotate-6">
                      <svg className="h-5 w-5 fill-[#b9a9d2] stroke-white stroke-[1.5]" viewBox="0 0 24 24">
                        <path d="m4 3 16 10-8 2-4 7Z" />
                      </svg>
                      <span className="rounded-md border border-[#e0d6ed] bg-[#e9e0f4] px-2 py-0.5 text-[9.5px] font-semibold text-[#4e3c66]">
                        You
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* ----------------- Scene 2: Code Window ----------------- */}
                {activeStep === 2 && (
                  <motion.div
                    key={`scene-2-${productType}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full max-w-[340px]"
                  >
                    <div className="rounded-xl border border-[#34563f] bg-[#283f31] text-[#d8e2ce] shadow-xl overflow-hidden -rotate-2">
                      <div className="flex items-center justify-between h-7 px-3 border-b border-white/10 bg-white/5 text-[8px] text-[#a5b29b]">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#718363]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#718363]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#718363]" />
                        </div>
                        <span className="font-mono text-[8px] text-[#a8c58d]">{activeProduct.file}</span>
                        <span className="w-6" />
                      </div>

                      <div className="p-3 font-mono text-[9.5px] sm:text-[10px] leading-[1.85]">
                        <p>
                          <span className="text-[#cab5de]">const</span> nextBigThing = &#123;
                        </p>
                        <p className="pl-3">
                          platform: <span className="text-[#c9e4a0]">{activeProduct.platform}</span>,
                        </p>
                        <p className="pl-3">
                          experience: <span className="text-[#c9e4a0]">"intuitive"</span>,
                        </p>
                        <p className="pl-3">
                          performance: <span className="text-[#c9e4a0]">"fast"</span>,
                        </p>
                        <p className="pl-3">
                          possibilities: <span className="text-[#c9e4a0]">"endless"</span>
                        </p>
                        <p>&#125;;</p>
                        <p className="mt-1">
                          <span className="text-[#cab5de]">build</span>(nextBigThing);
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1.5 border-t border-white/10 bg-white/5 text-[8px] text-[#a8c58d]">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        <span>Thoughtfully built. Thoroughly tested.</span>
                      </div>
                    </div>

                    {/* Test Card */}
                    <div className="absolute -bottom-3 -right-2 w-[165px] rounded-lg border border-[#dce5d1] bg-white p-3 shadow-md rotate-3">
                      <span className="block font-mono text-[7.5px] font-bold uppercase tracking-wider text-[#8a9b7d]">
                        QUALITY, BUILT IN
                      </span>
                      <div className="mt-1.5 space-y-1 text-[8.5px] text-[#6e805e]">
                        <div className="flex items-center gap-1.5">
                          <Check className="h-2.5 w-2.5 text-[#80a65b] shrink-0" />
                          <span>Every screen considered</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Check className="h-2.5 w-2.5 text-[#80a65b] shrink-0" />
                          <span>Tested on real devices</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Check className="h-2.5 w-2.5 text-[#80a65b] shrink-0" />
                          <span>Ready to grow with you</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ----------------- Scene 3: Launch Card ----------------- */}
                {activeStep === 3 && (
                  <motion.div
                    key={`scene-3-${productType}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full max-w-[315px]"
                  >
                    <div className="rounded-xl border border-[#dce2d4] bg-white p-5 shadow-xl -rotate-2">
                      <div className="flex items-center justify-between">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#edf3e4] text-[#668648]">
                          <Globe className="h-4 w-4" />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-[#f0f6e8] px-2 py-0.5 font-mono text-[8px] font-bold text-[#739553] tracking-wider uppercase">
                          <span className="h-1 w-1 rounded-full bg-[#8caf66] animate-pulse" />
                          LIVE
                        </span>
                      </div>

                      <h4 className="mt-3.5 text-[24px] font-[550] tracking-[-0.03em] text-[#263b30]">
                        Hello, world.
                      </h4>
                      <p className="text-[10px] text-[#929f84]">
                        Your {activeProduct.noun}. Out in the wild.
                      </p>

                      {/* Mini Area Chart */}
                      <div className="mt-3.5 rounded-lg border border-[#e9eddf] bg-[#fafcf6] p-2.5">
                        <div className="flex justify-between font-mono text-[7px] font-bold uppercase tracking-wider text-[#94a180]">
                          <span>JUST THE BEGINNING</span>
                          <span>↗</span>
                        </div>
                        <svg viewBox="0 0 240 58" className="mt-1.5 w-full h-11" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="howChartFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#d6e7bb" stopOpacity="0.75" />
                              <stop offset="100%" stopColor="#d6e7bb" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 50C15 50 18 37 34 40S53 46 67 35 83 38 100 28 115 33 130 24 151 28 166 16 182 23 198 10 218 16 240 2V58H0Z"
                            fill="url(#howChartFill)"
                          />
                          <path
                            d="M0 50C15 50 18 37 34 40S53 46 67 35 83 38 100 28 115 33 130 24 151 28 166 16 182 23 198 10 218 16 240 2"
                            fill="none"
                            stroke="#88a866"
                            strokeWidth="2"
                          />
                        </svg>
                      </div>

                      <div className="flex items-center justify-between mt-3 text-[8.5px] font-mono text-[#9ba58e]">
                        <span>{activeProduct.domain}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </div>
                    </div>

                    {/* Launch Sticky Note */}
                    <div className="absolute -top-3 -right-3 w-[105px] rounded-md border border-[#d7e7ba] bg-[#e2efc6] p-2.5 shadow-md rotate-6 text-[10px] font-medium text-[#2d4624] leading-snug">
                      <Sparkles className="h-3 w-3 text-[#6b8c47] mb-0.5" />
                      Small spark.<br />Big possibilities.
                    </div>

                    {/* Launch Proof */}
                    <div className="absolute -bottom-2 right-2 hidden sm:flex items-center gap-1.5 rounded-lg border border-[#dfe6d6] bg-white px-2.5 py-1 text-[9px] font-medium text-[#627454] shadow-sm rotate-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8aaf60] ring-4 ring-[#f0f6e7]" />
                      A launch. Not a goodbye.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Visual Footer (Counter + Next Step Button) */}
            <div className="relative z-10 flex items-center justify-end border-t border-[#dfe4d8]/70 pt-3">

              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1 text-[10px] sm:text-[10.5px] font-semibold text-[#60774f] hover:border-[#d3dfc5] hover:bg-white/80 transition-all duration-200"
              >
                <span>{activeStep === 3 ? "Start your project" : "Next step"}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* ===================== Call to Action Footer ===================== */}
        <footer className="mt-8 pt-7 border-t border-[#dfe4d8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dfe8d2] bg-[#eaf0e0] text-[#729153]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h4 className="text-[16px] sm:text-[17px] font-[550] tracking-[-0.02em] text-[#263b30]">
                Have something in mind?
              </h4>
            </div>
          </div>

          <div className="flex flex-col sm:items-end">
            <button
              type="button"
              onClick={handleOpenModal}
              className="group inline-flex items-center justify-center gap-3 rounded-lg border border-[#284734] bg-[#284734] px-5 py-3 text-[11.5px] font-semibold text-white transition-all duration-200 hover:bg-[#365b40] hover:shadow-[0_4px_12px_rgba(40,71,52,0.18)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Tell us about your idea</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </footer>
      </div>

      {/* ===================== Interactive Project Brief Modal ===================== */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-[#1d3428]/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#e0e6d8] bg-[#f7f8f3] text-[#263b30] p-6 sm:p-9 shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close project brief dialog"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#dfe4d8] bg-transparent text-[#263b30] hover:bg-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              {modalView === "form" ? (
                /* Form View */
                <div>
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#83976d] mb-2">
                    YOUR NEXT BIG THING
                  </span>
                  <h3 className="text-[26px] sm:text-[32px] font-[550] leading-[1.15] tracking-[-0.04em] text-[#263b30]">
                    Let’s give your idea<br />a starting point.
                  </h3>
                  <p className="mt-2 text-[12px] text-[#7d8973] leading-relaxed">
                    Create a short project brief you can download and share with your development team.
                  </p>

                  <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor={`${formId}-name`} className="block text-[11px] font-semibold text-[#647956] mb-1.5">
                          Your name
                        </label>
                        <input
                          id={`${formId}-name`}
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Taylor"
                          className="w-full rounded-lg border border-[#dbe2d2] bg-white px-3 py-2 text-[12.5px] text-[#263b30] placeholder:text-[#a5ad9c] focus:border-[#6e9653] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor={`${formId}-email`} className="block text-[11px] font-semibold text-[#647956] mb-1.5">
                          Email address
                        </label>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full rounded-lg border border-[#dbe2d2] bg-white px-3 py-2 text-[12.5px] text-[#263b30] placeholder:text-[#a5ad9c] focus:border-[#6e9653] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${formId}-product`} className="block text-[11px] font-semibold text-[#647956] mb-1.5">
                        What are we building?
                      </label>
                      <select
                        id={`${formId}-product`}
                        value={briefProduct}
                        onChange={(e) => setBriefProduct(e.target.value as ProductType)}
                        className="w-full rounded-lg border border-[#dbe2d2] bg-white px-3 py-2 text-[12.5px] text-[#263b30] focus:border-[#6e9653] focus:outline-none"
                      >
                        <option value="website">A website</option>
                        <option value="webapp">A web app</option>
                        <option value="mobile">A mobile app</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`${formId}-idea`} className="block text-[11px] font-semibold text-[#647956] mb-1.5">
                        A little about your idea
                      </label>
                      <textarea
                        id={`${formId}-idea`}
                        required
                        minLength={10}
                        rows={4}
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        placeholder="The idea, the challenge, the people it’s for…"
                        className="w-full rounded-lg border border-[#dbe2d2] bg-white p-3 text-[12.5px] text-[#263b30] placeholder:text-[#a5ad9c] focus:border-[#6e9653] focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-between rounded-lg bg-[#284734] px-5 py-3 text-[12px] font-semibold text-white transition-all hover:bg-[#365b40]"
                    >
                      <span>Create my project brief</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[9.5px] text-[#95a087] pt-1">
                      <Lock className="h-3 w-3" />
                      <span>Your details stay in this page. Nothing is sent or saved.</span>
                    </div>
                  </form>
                </div>
              ) : (
                /* Result View */
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d7e7c2] bg-[#e7f0db] text-[#759951] mb-4">
                    <Check className="h-5 w-5 stroke-[2.5]" />
                  </span>
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#83976d] mb-1.5">
                    FIRST STEP, TAKEN
                  </span>
                  <h3 className="text-[26px] sm:text-[30px] font-[550] leading-[1.15] tracking-[-0.04em] text-[#263b30]">
                    A good idea.<br />Now, a clear beginning.
                  </h3>
                  <p className="mt-2 text-[12px] text-[#7d8973] leading-relaxed">
                    Your brief is ready. Download it and share it with your development team to start the conversation. Nothing has been submitted.
                  </p>

                  <div className="mt-5 rounded-lg border border-[#dfe4d8] bg-white p-4">
                    <div className="flex items-center justify-between border-b border-[#edf0e7] pb-2.5">
                      <strong className="text-[12.5px] font-semibold text-[#263b30]">
                        {PRODUCTS[briefProduct].label} project
                      </strong>
                      <span className="text-[10.5px] text-[#8e9c81]">
                        Typically {PRODUCTS[briefProduct].total}
                      </span>
                    </div>
                    <p className="mt-3 text-[12px] text-[#7c8871] leading-relaxed max-h-[140px] overflow-y-auto whitespace-pre-wrap break-words">
                      {idea}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#284734] px-5 py-2.5 text-[11.5px] font-semibold text-white transition-all hover:bg-[#365b40]"
                    >
                      <span>Download brief</span>
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalView("form")}
                      className="text-[11.5px] font-medium text-[#7f906f] underline underline-offset-4 hover:text-[#263b30]"
                    >
                      Edit details
                    </button>
                  </div>

                  {downloadStatus && (
                    <p className="mt-3 text-[10.5px] text-[#7d9269]" role="status">
                      {downloadStatus}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
