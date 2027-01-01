import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, MessageSquareDot } from "lucide-react"
import { useChat } from "../lib/chat"
import ChatDemo from "./ChatDemo"
import { EASE, BrandName } from "./primitives"

const WORDS = ["web apps.", "mobile apps.", "websites.", "platforms."]

function RotatingWord() {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <span className="whitespace-nowrap font-display italic text-accent">
        {WORDS[0]}
      </span>
    )
  }

  return (
    <span className="relative inline-block overflow-hidden align-baseline">
      {/* keeps layout width = longest word */}
      <span className="invisible whitespace-nowrap font-display italic" aria-hidden="true">
        {WORDS.reduce((a, b) => (a.length > b.length ? a : b))}
      </span>
      {WORDS.map((w, i) => (
        <motion.span
          key={w}
          aria-hidden="true"
          className="absolute inset-0 flex items-baseline whitespace-nowrap font-display italic text-accent"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: ["110%", "0%", "0%", "-110%"], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 9,
            times: [0, 0.08, 0.25, 0.33],
            delay: i * 2.25,
            repeat: Infinity,
            ease: EASE,
          }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  )
}

const HEAD_LINES = ["Get Your Website,", "Software and", "Application"]

export default function Hero() {
  const { openChat } = useChat()
  const reduceMotion = useReducedMotion()

  return (
    /* full-screen on desktop, sized to leave room for the fixed navbar.
       min-height uses small-viewport units so iOS Safari / Chrome mobile don't
       get a viewport taller than the visible area when the URL bar collapses. */
    <section
      id="top"
      className="relative flex w-full items-center overflow-hidden pt-[112px] sm:pt-[120px] lg:min-h-[100vh] lg:min-h-[100svh] lg:pt-[88px]"
    >
      {/* backdrop */}
      <div
        className="hairline-grid mask-radial pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(55,52,240,0.10),transparent_65%)] blur-2xl sm:h-[520px] sm:w-[520px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-[18%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(15,138,95,0.10),transparent_65%)] blur-2xl sm:h-[460px] sm:w-[460px]"
        aria-hidden="true"
      />

      {/* hairline that sits flush with the bottom edge of the fixed nav */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[67px] hidden h-px bg-line/60 sm:top-[71px] lg:top-[71px] lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 px-4 pb-14 pt-6 sm:px-8 sm:gap-12 sm:pb-20 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:pt-[96px] lg:pb-16">
        {/* ============== copy column ============== */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          {/* pill */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-paper-2/70 py-1.5 pl-2 pr-4 backdrop-blur">
            <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper">
              agency
            </span>
            <span className="truncate text-[12px] text-ink-2 sm:text-[12.5px]">
              Accepting new web &amp; mobile projects for Q1 / Q2
            </span>
          </div>

          {/* headline — content is ALWAYS in the DOM at full opacity. The wrapper
              handles the single entrance; per-line motion is split-cascade only
              (no nested opacity:0 initial values that could stick on glitch). */}
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 1.6,
                    ease: EASE,
                  }
            }
            className="mt-6 max-w-[16ch] font-medium leading-[1.04] tracking-[-0.04em] sm:mt-7"
            style={{ fontSize: "clamp(2rem, 5.4vw, 4.9rem)" }}
          >
            {HEAD_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block pt-2" style={{ fontSize: "clamp(1.7rem, 5vw, 4.6rem)" }}>
              <RotatingWord />
            </span>
          </motion.h1>

          {/* body copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
            className="mt-7 max-w-[44ch] text-[15.5px] leading-relaxed text-ink-soft sm:mt-9 sm:max-w-[46ch] sm:text-[17.5px]"
          >
            <BrandName className="font-semibold text-ink" /> engineers high-performance web applications.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
          >
            <a
              href="#pricing"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[14.5px] font-medium text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-16px_rgba(16,16,16,0.6)] sm:w-auto sm:justify-start"
            >
              Estimate your project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              onClick={openChat}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-line-2 px-7 py-4 text-[14.5px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-ink sm:w-auto sm:justify-start"
            >
              <MessageSquareDot className="h-4 w-4 text-accent" />
              Chat with our team
            </button>
          </motion.div>

          {/* trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft sm:mt-11 sm:gap-x-6 sm:text-[11px]"
          >
            <span>React &amp; Next.js</span>
            <span className="h-1 w-1 rounded-full bg-line-2" />
            <span>React Native (iOS &amp; Android)</span>
            <span className="h-1 w-1 rounded-full bg-line-2" />
            <span>Full Code Ownership</span>
          </motion.div>
        </div>

        {/* ============== demo column ============== */}
        <div className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:col-span-5 lg:max-w-none">
          <ChatDemo />
        </div>
      </div>
    </section>
  )
}
