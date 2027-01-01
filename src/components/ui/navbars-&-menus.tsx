import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion"
import { Menu, X, ArrowRight, Sparkles } from "lucide-react"
import { NAV_LINKS } from "../../lib/content"
import { useChat } from "../../lib/chat"
import { Logo, BrandName, EASE } from "../primitives"

interface NavLink {
  label: string
  href: string
}

interface AuroraGlassNavProps {
  links?: NavLink[]
  brandName?: React.ReactNode
  ctaText?: string
  ctaHref?: string
  className?: string
}

export function AuroraGlassNav({
  links = NAV_LINKS,
  brandName = <BrandName className="text-[16.5px] font-bold" />,
  ctaText = "Estimate project",
  ctaHref = "#pricing",
  className = "",
}: AuroraGlassNavProps) {
  const { openChat } = useChat()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 280, damping: 36, mass: 0.3 })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4 transition-all duration-500 ${className}`}
    >
      {/* Crystal Glass Pill Container (Clean, transparent, no colored orb tints) */}
      <div
        className={`relative w-full max-w-[1140px] overflow-hidden rounded-full border transition-all duration-500 backdrop-blur-xl ${
          scrolled
            ? "border-line bg-paper/90 py-2 sm:py-2.5 shadow-[0_16px_40px_-15px_rgba(16,16,16,0.12)]"
            : "border-line-2/80 bg-paper/75 py-2.5 sm:py-3 shadow-[0_12px_36px_-15px_rgba(16,16,16,0.07)]"
        }`}
      >
        {/* Specular top highlight */}
        <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        {/* Navbar Inner Content */}
        <div className="relative z-10 mx-auto flex items-center justify-between px-4 sm:px-6">
          {/* Logo / Brand */}
          <a href="#top" className="group flex shrink-0 items-center gap-2.5">
            <Logo className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
            {brandName}
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-ink-soft transition-colors duration-200 hover:text-ink"
              >
                {/* Clean Gliding Glass Pill on Hover */}
                {hoveredIdx === idx && (
                  <motion.span
                    layoutId="glass-nav-hover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-line bg-ink/[0.04] shadow-sm backdrop-blur-sm"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* CTA Pill */}
            <a
              href={ctaHref}
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-2 hover:shadow-[0_10px_25px_-8px_rgba(16,16,16,0.6)]"
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-2 bg-paper/60 text-ink backdrop-blur-md transition-colors hover:bg-paper md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Crisp Scroll Progress Line */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-ink/70"
        />
      </div>

      {/* Clean Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-x-3 top-[72px] sm:inset-x-4 sm:top-20 overflow-hidden rounded-[26px] border border-line bg-paper/95 p-4 shadow-[0_24px_60px_-15px_rgba(16,16,16,0.15)] backdrop-blur-2xl md:hidden"
          >
            <div className="relative z-10 flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-paper-2"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-2 border-t border-line/60 pt-3">
                <a
                  href={ctaHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-[14px] font-semibold text-paper"
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default AuroraGlassNav
