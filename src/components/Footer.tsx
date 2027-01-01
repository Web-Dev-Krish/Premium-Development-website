import { useEffect, useRef, useState, type PointerEvent } from "react"
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react"
import { useChat } from "../lib/chat"
import { Logo, BrandName } from "./primitives"

const COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Services",
    links: ["Web Applications", "React Native Apps", "SaaS Platforms", "UI/UX Design", "Custom Backends"],
  },
  {
    title: "Technologies",
    links: ["React & Next.js", "React Native", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Company",
    links: ["About Us", "Development Process", "Pricing Plans", "Brief Generator", "Contact Nitish"],
  },
  {
    title: "Resources",
    links: ["Project Estimator", "Case Studies", "Architecture Audit", "WhatsApp Support", "FAQ"],
  },
]

export default function Footer() {
  const { openChat } = useChat()
  const brandStageRef = useRef<HTMLDivElement>(null)
  const tapTimerRef = useRef<number | null>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isTapped, setIsTapped] = useState(false)

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current)
      }
    }
  }, [])

  const updateGlowPosition = (e: PointerEvent<HTMLDivElement>) => {
    const el = brandStageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--glow-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--glow-y", `${e.clientY - rect.top}px`)
  }

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    updateGlowPosition(e)
    if (e.pointerType !== "touch") {
      setIsHovering(true)
    }
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    updateGlowPosition(e)
    if (e.pointerType !== "touch" && !isHovering) {
      setIsHovering(true)
    }
  }

  const handlePointerLeave = () => {
    setIsHovering(false)
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    updateGlowPosition(e)
    setIsTapped(true)
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current)
    }
    tapTimerRef.current = window.setTimeout(() => {
      setIsTapped(false)
    }, 950)
  }

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:py-16 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8 lg:py-20">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Logo className="h-8 w-auto object-contain" />
              <BrandName className="text-[17px] font-bold" />
            </div>
            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-relaxed text-ink-soft sm:text-[14px]">
              Engineering studio building high-performance web applications,
              React Native mobile apps, and custom websites.
            </p>
            <button
              onClick={openChat}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-2.5 text-[12.5px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-ink sm:mt-7 sm:text-[13px]"
            >
              Chat with us
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-line/70 pt-5 text-[13px] text-ink-2">
              <a
                href="https://wa.me/919453965506?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project%20with%20DevSiy."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 transition-colors hover:text-[#25D366]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-transform group-hover:scale-110">
                  <MessageCircle className="h-3 w-3" />
                </span>
                <span>WhatsApp: +91 9453965506</span>
              </a>
              <a
                href="tel:+919453965506"
                className="group inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-paper-2 text-ink-soft transition-transform group-hover:scale-110">
                  <Phone className="h-3 w-3" />
                </span>
                <span>Call: +91 9453965506</span>
              </a>
              <a
                href="mailto:nitishwebdev@outlook.com"
                className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent transition-transform group-hover:scale-110">
                  <Mail className="h-3 w-3" />
                </span>
                <span>nitishwebdev@outlook.com</span>
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                {col.title}
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={openChat}
                      className="text-[13px] text-ink-2 transition-colors hover:text-accent sm:text-[13.5px]"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:py-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft sm:text-[10.5px]">
            © {new Date().getFullYear()} DevSiy labs bv · amsterdam
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft sm:gap-x-6 sm:text-[10.5px]">
            <span className="transition-colors hover:text-ink">Privacy</span>
            <span className="transition-colors hover:text-ink">Terms</span>
            <span className="transition-colors hover:text-ink">DPA</span>
            <span className="flex items-center gap-2 text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> all systems live
            </span>
          </div>
        </div>
      </div>

      <div
        ref={brandStageRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        className={`footer-brand-stage overflow-hidden px-5 sm:px-8 ${
          isHovering ? "is-glowing" : ""
        } ${isTapped ? "is-tapped" : ""}`}
      >
        <div className="footer-brand-ambient" aria-hidden="true" />
        <div className="relative">
          <p
            className="select-none text-center font-helvetica text-[clamp(2.8rem,15vw,15rem)] font-bold leading-[0.78] tracking-[-0.055em] text-ink/[0.07]"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Dev<span style={{ color: "rgba(123, 122, 240, 0.22)" }}>Siy</span>
          </p>
          <p
            aria-hidden="true"
            className="footer-brand-glow-text text-center font-helvetica text-[clamp(2.8rem,15vw,15rem)] font-bold leading-[0.78] tracking-[-0.055em] text-[#3734f0]/80"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Dev<span style={{ color: "#7b7af0" }}>Siy</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
