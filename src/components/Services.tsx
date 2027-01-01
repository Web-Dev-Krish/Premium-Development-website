import { motion } from "framer-motion"
import { Monitor, Smartphone, Cloud, Settings2 } from "lucide-react"
import { EASE, Reveal, SectionHeading, Serif } from "./primitives"

interface TechTag {
  name: string
  icon?: string
  svg?: React.ReactNode
}

interface ServiceCardData {
  index: string
  title: string
  icon: typeof Monitor
  tags: TechTag[]
}

const SERVICES: ServiceCardData[] = [
  {
    index: "01",
    title: "Web Applications",
    icon: Monitor,
    tags: [
      { name: "React", icon: "/React.png" },
      { name: "Next.js", icon: "/Next.js.png" },
      { name: "Node.js", icon: "/Node.js.png" },
      { name: "TypeScript", icon: "/TypeScript.png" },
      { name: "PostgreSQL", icon: "/PostgresSQL.png" },
      { name: "Tailwind CSS", icon: "/Tailwind%20CSS.png" },
    ],
  },
  {
    index: "02",
    title: "Mobile Applications",
    icon: Smartphone,
    tags: [
      { name: "React Native", icon: "/React.png" },
      { name: "Android Studio", icon: "/Android%20Studio.png" },
    ],
  },
  {
    index: "03",
    title: "SaaS Platforms",
    icon: Cloud,
    tags: [
      { name: "Node.js", icon: "/Node.js.png" },
      { name: "Express", icon: "/Express.png" },
      { name: "PostgreSQL", icon: "/PostgresSQL.png" },
      {
        name: "Stripe",
        svg: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#635BFF]" aria-hidden="true">
            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697.5 12.531.5 7.502.5 3.992 3.167 3.992 7.378c0 5.064 4.545 6.425 7.377 7.472 2.17.805 3.355 1.425 3.355 2.409 0 .83-.682 1.305-1.9 1.305-2.228 0-4.708-.94-6.31-1.78l-.89 5.568c1.554.717 4.28 1.148 6.945 1.148 5.029 0 8.54-2.667 8.54-6.878 0-5.118-4.545-6.444-7.133-7.472z"/>
          </svg>
        ),
      },
      {
        name: "AWS",
        svg: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#FF9900]" aria-hidden="true">
            <path d="M6.862 14.935c-.886.71-2.127 1.115-3.238 1.115-1.567 0-2.986-.777-3.624-1.99-.07-.132.023-.284.17-.184 1.168.792 2.67 1.267 4.225 1.267 1.002 0 2.083-.248 3.064-.78.148-.08.283.076.155.192l-.752.38zm16.732-2.115c-.247-.32-.676-.148-.847.167-.84 1.542-2.14 2.89-3.722 3.864-.136.084-.07.288.085.247 1.666-.437 3.237-1.529 4.316-2.996.11-.148.016-.44-.168-.282zm.399 2.65c-.092-.12-.24-.076-.328.028-.617.728-1.396 1.32-2.296 1.743-.14.066-.08.267.072.24 1.007-.179 1.967-.745 2.73-1.633.092-.106.014-.258-.178-.378zM14.484 2.228c-.147-.042-.294.053-.294.205v6.52c0 .126.084.237.21.268l2.368.579a.273.273 0 00.326-.268V3.012a.273.273 0 00-.326-.268l-2.284.516zm-5.32 1.2c-.147-.042-.294.053-.294.205v4.12c0 .126.084.237.21.268l2.368.579a.273.273 0 00.326-.268V4.212a.273.273 0 00-.326-.268l-2.284.516zm-5.32 1.2c-.147-.042-.294.053-.294.205v1.72c0 .126.084.237.21.268l2.368.579a.273.273 0 00.326-.268V5.412a.273.273 0 00-.326-.268l-2.284.516z"/>
          </svg>
        ),
      },
      {
        name: "Docker",
        svg: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#2496ED]" aria-hidden="true">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.929 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H8.1a.185.185 0 00-.184.186v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185m21.758 1.488c-.373-.243-.997-.333-1.631-.219-.175.031-.565.176-.74.288a5.556 5.556 0 00-.912.753c-.34.341-.75.766-1.34 1.077-.962.508-2.072.548-3.056.237-1.344-.424-2.316-1.571-2.454-2.898h-10.74a.185.185 0 00-.185.185v.42c.005.65.074 1.488.243 2.155.676 2.658 2.508 4.418 5.485 5.275 1.41.405 3.01.468 4.547.18 2.257-.424 4.098-1.745 5.273-3.791.432.062.871.07 1.303.023 1.07-.116 1.956-.639 2.508-1.479.467-.714.61-1.636.403-2.585"/>
          </svg>
        ),
      },
    ],
  },
]

function WebMockup() {
  const bars = [36, 58, 42, 75, 52, 85, 96]

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-line bg-paper-2/60 shadow-[0_4px_20px_-8px_rgba(16,16,16,0.06)]">
      {/* Browser window header */}
      <div className="flex items-center justify-between border-b border-line bg-paper px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
          <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
          <span className="h-2 w-2 rounded-full bg-[#27CA40]" />
        </div>
        <div className="h-3 w-24 rounded-full border border-line bg-paper-2" />
        <span className="w-6" />
      </div>

      <div className="p-3.5 sm:p-4">
        {/* Placeholder horizontal layout bars */}
        <div className="mb-3 flex items-center gap-2">
          <div className="h-1.5 w-[38%] rounded-full bg-accent/40" />
          <div className="h-1.5 w-[22%] rounded-full bg-ink/10" />
          <div className="h-1.5 w-[18%] rounded-full bg-ink/10" />
        </div>

        {/* 3 cards grid */}
        <div className="mb-3 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg border border-line bg-paper p-1.5">
            <div className="h-1 w-6 rounded bg-accent/30" />
          </div>
          <div className="h-10 rounded-lg border border-line bg-paper p-1.5">
            <div className="h-1 w-6 rounded bg-mint/30" />
          </div>
          <div className="h-10 rounded-lg border border-line bg-paper p-1.5">
            <div className="h-1 w-6 rounded bg-ink/10" />
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex h-16 items-end gap-1.5 rounded-xl border border-line bg-paper p-2">
          {bars.map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${height}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.06 * i, ease: EASE }}
              className={`flex-1 rounded-t-sm transition-colors ${
                i === bars.length - 1 ? "bg-accent" : "bg-ink/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function MobileMockup() {
  return (
    <div className="flex justify-center">
      <div className="relative h-[230px] w-[138px] overflow-hidden rounded-[26px] border-2 border-line-2 bg-paper shadow-[0_10px_30px_-10px_rgba(16,16,16,0.12)]">
        {/* Notch */}
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-line-2" />

        {/* Screen content */}
        <div className="p-3 pt-2.5">
          {/* Avatar sphere */}
          <div className="mb-2 flex items-center justify-between">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-accent to-mint shadow-sm" />
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          </div>

          {/* Placeholder lines */}
          <div className="mb-1 h-1.5 w-[70%] rounded-full bg-ink/15" />
          <div className="mb-2.5 h-1.5 w-[45%] rounded-full bg-ink/10" />

          {/* Pulse card */}
          <div className="mb-2 flex h-14 items-center justify-center rounded-xl border border-line bg-paper-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="text-mint"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Mini 2 cards */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-6 rounded-md border border-line bg-paper" />
            <div className="h-6 rounded-md border border-line bg-paper" />
          </div>

          {/* Dot indicators */}
          <div className="mt-2.5 flex justify-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-accent" />
            <div className="h-1.5 w-1.5 rounded-full bg-line-2" />
            <div className="h-1.5 w-1.5 rounded-full bg-line-2" />
            <div className="h-1.5 w-1.5 rounded-full bg-line-2" />
          </div>
        </div>
      </div>
    </div>
  )
}

function SaaSMockup() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-line bg-paper-2/60 shadow-[0_4px_20px_-8px_rgba(16,16,16,0.06)]">
      {/* Header with dots */}
      <div className="flex items-center justify-between border-b border-line bg-paper px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
          <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
          <span className="h-2 w-2 rounded-full bg-[#27CA40]" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">Admin</span>
      </div>

      <div className="p-3.5">
        {/* Settings header */}
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-accent-soft text-accent">
            <Settings2 className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1">
            <div className="mb-1 h-1.5 w-[55%] rounded-full bg-ink/20" />
            <div className="h-1 w-[35%] rounded-full bg-ink/10" />
          </div>
        </div>

        {/* 3 Status rows */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-lg border border-line bg-paper p-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              <div className="h-1.5 w-16 rounded-full bg-ink/15 sm:w-20" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-mint font-medium">
              Active
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-line bg-paper-2 p-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <div className="h-1.5 w-12 rounded-full bg-ink/10 sm:w-16" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink-soft">
              Pending
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-line bg-paper p-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              <div className="h-1.5 w-14 rounded-full bg-ink/15 sm:w-18" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-mint font-medium">
              Active
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ServiceCard({ service, index }: { service: ServiceCardData; index: number }) {
  const Icon = service.icon

  return (
    <Reveal delay={index * 0.1} className="h-full">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="group flex h-full flex-col justify-between rounded-[28px] border border-line bg-paper p-6 transition-all duration-500 hover:border-ink/25 hover:shadow-[0_30px_80px_-40px_rgba(16,16,16,0.35)] sm:p-8"
      >
        <div>
          {/* Header: Icon badge & Index number */}
          <div className="flex items-start justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-paper-2 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft">
              {service.index}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-7 text-[20px] font-medium leading-tight tracking-[-0.025em] text-ink sm:mt-8 sm:text-[22px]">
            {service.title}
          </h3>

          {/* Visual Mockup Preview */}
          <div className="my-7 flex items-center justify-center min-h-[150px] sm:min-h-[170px]">
            {service.index === "01" && <WebMockup />}
            {service.index === "02" && <MobileMockup />}
            {service.index === "03" && <SaaSMockup />}
          </div>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line/60">
          {service.tags.map((tag) => (
            <span
              key={tag.name}
              className="group/tag inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-2/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft transition-all duration-300 group-hover:border-line-2 group-hover:text-ink hover:bg-paper hover:border-ink/40"
            >
              {tag.icon ? (
                <img
                  src={tag.icon}
                  alt=""
                  className="h-3.5 w-3.5 object-contain shrink-0 transition-transform duration-200 group-hover/tag:scale-110"
                  loading="lazy"
                />
              ) : tag.svg ? (
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center transition-transform duration-200 group-hover/tag:scale-110">
                  {tag.svg}
                </span>
              ) : null}
              <span>{tag.name}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section
      id="product"
      className="relative mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32"
    >
      {/* Anchor for #services */}
      <span id="services" className="absolute -top-24" aria-hidden="true" />

      {/* Section Header matching site's typography & layout */}
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Three pillars of <Serif>digital</Serif>
              <br className="hidden sm:block" /> excellence.
            </>
          }
        />
      </div>

      {/* 3 Pillars Grid */}
      <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.index} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}
