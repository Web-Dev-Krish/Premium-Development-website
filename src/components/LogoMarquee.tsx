import { METRICS } from "../lib/content"
import { CountUp, Reveal } from "./primitives"
import { SlidingLogoMarquee } from "./ui/ui-elements"

const COMPANIES = [
  {
    name: "Spotify",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.495 17.294a.75.75 0 01-1.033.25c-2.825-1.728-6.381-2.12-10.57-1.162a.75.75 0 11-.334-1.462c4.582-1.047 8.528-.601 11.687 1.341a.75.75 0 01.25 1.033zm1.465-3.26a.938.938 0 01-1.291.309c-3.235-1.99-8.167-2.564-11.994-1.401a.937.937 0 11-.546-1.794c4.37-1.328 9.807-.686 13.522 1.6a.938.938 0 01.309 1.286zm.126-3.41c-3.879-2.304-10.278-2.516-13.987-1.39a1.125 1.125 0 01-.652-2.155c4.257-1.292 11.31-1.047 15.783 1.608a1.125 1.125 0 01-1.144 1.937z" />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M12 1L24 22H0L12 1z" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.82 17.514L10.3 8.35v8.52H8.5V6.87h1.76l7.74 9.42V6.87h1.82v10.644h-.2z" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697.5 12.531.5 7.502.5 3.992 3.167 3.992 7.378c0 5.064 4.545 6.425 7.377 7.472 2.17.805 3.355 1.425 3.355 2.409 0 .83-.682 1.305-1.9 1.305-2.228 0-4.708-.94-6.31-1.78l-.89 5.568c1.554.717 4.28 1.148 6.945 1.148 5.029 0 8.54-2.667 8.54-6.878 0-5.118-4.545-6.444-7.133-7.472z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M8.5 24c2.485 0 4.5-2.015 4.5-4.5V15H8.5a4.5 4.5 0 000 9zM15.5 9a4.5 4.5 0 100-9H8.5a4.5 4.5 0 000 9h7zm-7 0a4.5 4.5 0 100 9H13V9H8.5zm7 0a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM13 4.5A4.5 4.5 0 018.5 0h7A4.5 4.5 0 0113 4.5z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.768c-.42-.326-.98-.7-2.054-.607L2.919 2.281c-.466.047-.56.327-.374.514zm.793 4.34v13.535c0 .7.373.933 1.166.887l14.195-.84c.793-.047.887-.56.887-1.12V7.475c0-.607-.28-.887-.84-.84l-14.568.84c-.607.047-.84.373-.84.933zm13.167.373c.093.42.093.84 0 1.26l-1.073 4.713c-.14.607-.373.747-.887.747h-1.54c-.466 0-.606-.233-.42-.653l1.167-2.846-3.874 4.573c-.327.373-.653.513-1.026.513h-1.447c-.513 0-.653-.327-.513-.84l1.353-5.086c.094-.42.047-.793-.42-.84l-.84-.093c-.187-.047-.28-.233-.187-.42l.653-1.026c.14-.233.42-.327.7-.327l3.687-.233c.513 0 .746.326.653.84l-.84 3.08 3.92-4.667c.373-.466.7-.653 1.213-.653h1.727c.466 0 .606.327.466.84z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L.412 13.97a.792.792 0 0 0 .616 1.276H12v8.958a.396.396 0 0 0 .716.233l10.872-13.807a.792.792 0 0 0-.616-1.276z" />
      </svg>
    ),
  },
  {
    name: "OpenAI",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.771-4.209 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.746-7.07zM13.26 22.43a4.47 4.47 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 8.654a4.47 4.47 0 0 1 2.34-1.974V12.2a.76.76 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 8.654zm16.597 3.855l-5.833-3.387L15.119 8a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.669zm2.01-4.89l-.142-.086-4.773-2.782a.776.776 0 0 0-.785 0L9.409 8.12V5.783a.08.08 0 0 1 .032-.062l4.84-2.796a4.5 4.5 0 0 1 6.666 4.383zM7.172 13.97l-2.02-1.168a.08.08 0 0 1-.038-.052V7.167a4.5 4.5 0 0 1 7.369-3.454l-.14.08-4.78 2.76a.795.795 0 0 0-.391.681v6.736zm1.526-2.58l2.97-1.714a.79.79 0 0 0 .391-.68V5.56l2.97 1.715a.79.79 0 0 0 .783 0l2.97-1.715v3.436a.79.79 0 0 0 .392.68l2.97 1.715-2.97 1.715a.79.79 0 0 0-.392.68v3.436l-2.97-1.715a.79.79 0 0 0-.783 0l-2.97 1.715v-3.436a.79.79 0 0 0-.391-.68l-2.97-1.714z" />
      </svg>
    ),
  },
  {
    name: "Microsoft",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.628h11.377V24H0zm12.623 0H24V24H12.623z" />
      </svg>
    ),
  },
]

export function LogoMarquee() {
  return (
    <section className="relative w-full overflow-hidden border-y border-line bg-paper py-16 sm:py-20">
      {/* Subtle radial dot matrix background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(16,16,16,0.08)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center mb-12 sm:mb-14">
        <Reveal>
          <h3 className="font-mono text-[11px] font-semibold tracking-[0.24em] text-ink-soft uppercase mb-3.5 sm:mb-4">
            Trusted By
          </h3>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="font-sans text-[clamp(1.75rem,3.8vw,2.5rem)] font-bold tracking-[-0.035em] text-ink leading-tight">
            Powering the next generation of startups.
          </p>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SlidingLogoMarquee speed="normal">
          {COMPANIES.map((company, idx) => (
            <li
              key={`${company.name}-${idx}`}
              className="flex items-center justify-center shrink-0 list-none px-3 sm:px-4"
            >
              <div className="group/item flex items-center gap-2.5 sm:gap-3 text-ink/65 hover:text-ink transition-all duration-300 grayscale hover:grayscale-0 cursor-pointer">
                <div className="flex h-7 w-7 items-center justify-center transition-transform duration-300 group-hover/item:scale-110">
                  {company.icon}
                </div>
                <span className="font-sans text-[18px] sm:text-[20px] font-bold tracking-tight text-ink/80 group-hover/item:text-ink transition-colors duration-200">
                  {company.name}
                </span>
              </div>
            </li>
          ))}
        </SlidingLogoMarquee>
      </div>
    </section>
  )
}

export function Metrics() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
      <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 lg:divide-y-0">
        {METRICS.map((m, i) => (
          <Reveal
            key={m.label}
            delay={i * 0.08}
            className="px-2 py-8 sm:px-6 sm:py-9 lg:px-8"
          >
            <p className="text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-none tracking-[-0.045em]">
              <CountUp to={m.value} suffix={m.suffix} decimals={m.decimals ?? 0} />
            </p>
            <p className="mt-3 max-w-[24ch] text-[12.5px] leading-relaxed text-ink-soft sm:mt-4 sm:text-[13.5px]">
              {m.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
