import { motion } from "framer-motion"
import { ArrowRight, MessageSquareDot, Mail, Phone } from "lucide-react"
import { useChat } from "../lib/chat"
import { EASE, Reveal } from "./primitives"

export default function CTA() {
  const { openChat } = useChat()

  return (
    <section className="px-4 pb-20 sm:px-8 lg:pb-28">
      <Reveal>
        <div className="hairline-grid-dark relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[28px] sm:rounded-[36px] bg-ink px-6 py-16 sm:px-12 sm:py-20 lg:py-24 text-center text-paper shadow-[0_30px_90px_-30px_rgba(16,16,16,0.6)]">
          {/* Ambient glowing orbs */}
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(55,52,240,0.45),transparent_65%)] blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(15,138,95,0.3),transparent_65%)] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            {/* Eyebrow */}
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-paper/50">
              Have a project in mind?
            </p>

            {/* Heading */}
            <h2 className="mx-auto mt-4 max-w-[22ch] text-balance text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.035em] text-paper">
              Let’s build something{" "}
              <em className="font-display font-normal italic text-paper/90">remarkable</em> together.
            </h2>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <motion.a
                href="#pricing"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-paper px-8 py-4 text-[14px] sm:text-[14.5px] font-semibold text-ink shadow-lg transition-all duration-300 hover:bg-paper-2 hover:shadow-[0_18px_50px_-18px_rgba(251,250,248,0.5)] sm:w-auto"
              >
                <span>Estimate your project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                onClick={openChat}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-paper/25 bg-paper/5 px-8 py-4 text-[14px] sm:text-[14.5px] font-medium text-paper backdrop-blur-sm transition-all duration-300 hover:border-paper/60 hover:bg-paper/10 sm:w-auto"
              >
                <MessageSquareDot className="h-4 w-4 text-mint" />
                <span>Talk with our team</span>
              </motion.button>
            </div>

            {/* Direct Contact Cards */}
            <div className="mt-8 pt-7 border-t border-paper/15 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="https://wa.me/919453965506?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project%20with%20DevSiy."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4.5 py-2.5 text-[13px] font-medium text-paper transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366]/15 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-[#25D366] transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
                </svg>
                <span>WhatsApp: +91 9453965506</span>
              </a>

              <a
                href="tel:+919453965506"
                className="group inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4.5 py-2.5 text-[13px] font-medium text-paper transition-all duration-300 hover:border-paper hover:bg-paper/15"
              >
                <Phone className="h-3.5 w-3.5 text-paper/70 group-hover:text-paper" />
                <span>Call: +91 9453965506</span>
              </a>

              <a
                href="mailto:nitishwebdev@outlook.com"
                className="group inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4.5 py-2.5 text-[13px] font-medium text-paper transition-all duration-300 hover:border-accent hover:bg-accent/15 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-paper/70 group-hover:text-white" />
                <span>nitishwebdev@outlook.com</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
