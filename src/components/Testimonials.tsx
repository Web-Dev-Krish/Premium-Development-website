import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { TESTIMONIALS } from "../lib/content"
import { EASE, Reveal, SectionHeading } from "./primitives"

export default function Testimonials() {
  return (
    <section id="customers" className="border-y border-line bg-paper-2/40">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Client Stories"
          title={
            <>
              Teams that shipped with <em className="font-display italic">confidence</em>.
            </>
          }
          body="Verified feedback from founders and engineering leaders who shipped with DevSiy."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex h-full flex-col justify-between rounded-[28px] border border-line bg-paper p-5 sm:p-7 md:p-9 transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(16,16,16,0.35)]"
              >
                <div>
                  <Quote className="h-6 w-6 text-accent/40" />
                  <blockquote className="mt-5 font-display text-[19px] leading-[1.42] tracking-[-0.01em] text-ink-2 sm:mt-6 sm:text-[22.5px]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3.5 border-t border-line pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] tracking-[0.08em] text-paper">
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-medium sm:text-[14px]">{t.name}</span>
                    <span className="block text-[12px] text-ink-soft sm:text-[12.5px]">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
