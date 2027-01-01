import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Check, ArrowRight, Sparkles } from "lucide-react"
import { useChat } from "../lib/chat"
import { EASE, Reveal, SectionHeading, Serif } from "./primitives"

import {
  CALCULATOR_CONFIG,
  type CurrencyCode,
  type Addon,
} from "../lib/calculatorData"

export default function Calculator() {
  const { openChat } = useChat()
  const [currency, setCurrency] = useState<CurrencyCode>("USD")
  const [serviceId, setServiceId] = useState<string>("web")
  const [scopeId, setScopeId] = useState<string>("s1")
  const [selectedAddonIds, setSelectedAddonIds] = useState<Set<string>>(new Set())
  const [openDropdown, setOpenDropdown] = useState<"service" | "scope" | "addons" | null>(null)
  const [ctaMessage, setCtaMessage] = useState<string>("")

  const dropdownContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownContainerRef.current && !dropdownContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const curConfig = CALCULATOR_CONFIG.currencies[currency]
  const fmt = (n: number) => {
    return curConfig.symbol + Math.round(n * curConfig.rate).toLocaleString(curConfig.locale)
  }

  const currentService =
    CALCULATOR_CONFIG.services.find((s) => s.id === serviceId) || CALCULATOR_CONFIG.services[0]
  const currentScope =
    CALCULATOR_CONFIG.scopes.find((s) => s.id === scopeId) || CALCULATOR_CONFIG.scopes[0]

  const scopeIds = CALCULATOR_CONFIG.scopes.map((s) => s.id)
  const currentScopeIdx = scopeIds.indexOf(currentScope.id)

  const isIncludedAt = (addon: Addon) => {
    const targetScope = addon.from?.[currentService.id]
    return targetScope ? scopeIds.indexOf(targetScope) : 99
  }

  const applicableAddons = CALCULATOR_CONFIG.addons.filter((a) =>
    a.applies.includes(currentService.id)
  )

  const lockedAddonIds = new Set(
    applicableAddons
      .filter((a) => isIncludedAt(a) <= currentScopeIdx)
      .map((a) => a.id)
  )

  // Paid addons are selected addons that are not already locked/included in the current scope
  const paidSelectedAddons = applicableAddons.filter(
    (a) => selectedAddonIds.has(a.id) && !lockedAddonIds.has(a.id)
  )

  const addTotal = paidSelectedAddons.reduce((sum, a) => sum + a.price, 0)
  const total = (currentService.price + addTotal) * currentScope.mult
  const lo = Math.round((total * (1 - CALCULATOR_CONFIG.rangePercent / 100)) / 10) * 10
  const hi = Math.round((total * (1 + CALCULATOR_CONFIG.rangePercent / 100)) / 10) * 10

  // Included features for tier
  const tierFeatures = (currentService.tiers[currentScope.id] || []).concat(
    applicableAddons
      .filter((a) => a.from?.[currentService.id] === currentScope.id)
      .map((a) => a.name)
  )

  // Selected extras to display in review panel
  const includedSelectedAddons = applicableAddons.filter(
    (a) => selectedAddonIds.has(a.id) && lockedAddonIds.has(a.id)
  )

  const toggleAddon = (id: string) => {
    if (lockedAddonIds.has(id)) return
    setSelectedAddonIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleCtaClick = () => {
    if (CALCULATOR_CONFIG.cta.href) {
      window.open(CALCULATOR_CONFIG.cta.href, "_blank", "noopener")
      return
    }
    setCtaMessage(
      `Thanks! We've prepared your estimate of ${fmt(lo)} – ${fmt(hi)}. Chat with us below or let's connect directly!`
    )
    openChat()
  }

  // Summary labels for dropdowns
  const serviceSummary = {
    title: currentService.name,
    sub: `From ${fmt(currentService.price)}`,
  }

  const scopeSummary = {
    title: currentScope.name,
    sub: `${currentScope.mult.toFixed(1)}x price`,
  }

  const addonsSummary = (() => {
    if (applicableAddons.length === lockedAddonIds.size) {
      return { title: "All extras included", sub: "Nothing more to add" }
    }
    const countPaid = paidSelectedAddons.length
    const countInc = includedSelectedAddons.length
    if (countPaid > 0 || countInc > 0) {
      const parts: string[] = []
      if (countPaid > 0) parts.push(`${countPaid} selected`)
      if (countInc > 0) parts.push(`${countInc} included`)
      return {
        title: parts.join(" · "),
        sub: countPaid > 0 ? `+${fmt(addTotal)}` : "Included in this plan",
      }
    }
    return {
      title: "None selected",
      sub: lockedAddonIds.size > 0 ? `${lockedAddonIds.size} already included` : "Optional extras",
    }
  })()

  return (
    <section id="pricing" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Estimate Calculator"
          title={
            <>
              What will your <Serif>project</Serif> cost?
            </>
          }
        />

        <Reveal delay={0.15}>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft hidden sm:inline">
              Currency
            </span>
            <div className="flex items-center rounded-full border border-line bg-paper-2 p-1">
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`rounded-full px-3.5 py-1 text-[13px] font-medium transition-all ${currency === "USD"
                  ? "bg-ink text-paper shadow-sm"
                  : "text-ink-soft hover:text-ink"
                  }`}
                aria-pressed={currency === "USD"}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("INR")}
                className={`rounded-full px-3.5 py-1 text-[13px] font-medium transition-all ${currency === "INR"
                  ? "bg-ink text-paper shadow-sm"
                  : "text-ink-soft hover:text-ink"
                  }`}
                aria-pressed={currency === "INR"}
              >
                INR (₹)
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 sm:mt-16 rounded-[28px] border border-line bg-paper p-4 sm:p-6 md:p-8 lg:p-10 shadow-[0_30px_90px_-40px_rgba(16,16,16,0.12)]">
        {/* Dropdowns row */}
        <div
          ref={dropdownContainerRef}
          className="grid grid-cols-1 gap-4 md:grid-cols-3 rounded-[20px] border border-line bg-paper-2/60 p-4 sm:p-5"
        >
          {/* Dropdown 1: What are you building? */}
          <div className="relative">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              1. What are you building?
            </span>
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "service" ? null : "service")}
              aria-expanded={openDropdown === "service"}
              className="flex min-h-[62px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-2.5 text-left transition-all hover:border-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="min-w-0">
                <strong className="block truncate text-[14.5px] font-semibold text-ink">
                  {serviceSummary.title}
                </strong>
                <small className="block text-[12.5px] text-ink-soft">{serviceSummary.sub}</small>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200 ${openDropdown === "service" ? "rotate-180 text-ink" : ""
                  }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "service" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[360px] overflow-y-auto rounded-2xl border border-ink bg-paper p-1 shadow-2xl"
                  role="listbox"
                >
                  {CALCULATOR_CONFIG.services.map((s) => {
                    const selected = s.id === serviceId
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setServiceId(s.id)
                          setOpenDropdown(null)
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition-colors ${selected ? "bg-paper-2" : "hover:bg-paper-2/70"
                          }`}
                        role="option"
                        aria-selected={selected}
                      >
                        <div className="min-w-0 pr-2">
                          <b className="block text-[14px] font-semibold text-ink">{s.name}</b>
                          <small className="block text-[12px] text-ink-soft">{s.note}</small>
                        </div>
                        <span className="shrink-0 font-mono text-[13px] font-semibold text-ink">
                          {fmt(s.price)}
                        </span>
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dropdown 2: How big is it? */}
          <div className="relative">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              2. How big is it?
            </span>
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "scope" ? null : "scope")}
              aria-expanded={openDropdown === "scope"}
              className="flex min-h-[62px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-2.5 text-left transition-all hover:border-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="min-w-0">
                <strong className="block truncate text-[14.5px] font-semibold text-ink">
                  {scopeSummary.title}
                </strong>
                <small className="block text-[12.5px] text-ink-soft">{scopeSummary.sub}</small>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200 ${openDropdown === "scope" ? "rotate-180 text-ink" : ""
                  }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "scope" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[360px] overflow-y-auto rounded-2xl border border-ink bg-paper p-1 shadow-2xl"
                  role="listbox"
                >
                  {CALCULATOR_CONFIG.scopes.map((sc) => {
                    const selected = sc.id === scopeId
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          setScopeId(sc.id)
                          setOpenDropdown(null)
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition-colors ${selected ? "bg-paper-2" : "hover:bg-paper-2/70"
                          }`}
                        role="option"
                        aria-selected={selected}
                      >
                        <div className="min-w-0 pr-2">
                          <b className="block text-[14px] font-semibold text-ink">{sc.name}</b>
                          <small className="block text-[12px] text-ink-soft">{sc.note}</small>
                        </div>
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dropdown 3: Extra features */}
          <div className="relative">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              3. Extra features
            </span>
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "addons" ? null : "addons")}
              aria-expanded={openDropdown === "addons"}
              className="flex min-h-[62px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-2.5 text-left transition-all hover:border-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="min-w-0">
                <strong className="block truncate text-[14.5px] font-semibold text-ink">
                  {addonsSummary.title}
                </strong>
                <small className="block text-[12.5px] text-ink-soft">{addonsSummary.sub}</small>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200 ${openDropdown === "addons" ? "rotate-180 text-ink" : ""
                  }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "addons" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[380px] overflow-y-auto rounded-2xl border border-ink bg-paper p-1 shadow-2xl thin-scroll"
                  role="listbox"
                  aria-multiselectable="true"
                >
                  {applicableAddons.map((addon) => {
                    const isLocked = lockedAddonIds.has(addon.id)
                    const isSelected = selectedAddonIds.has(addon.id) || isLocked

                    return (
                      <button
                        key={addon.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition-colors border-b border-line/60 last:border-b-0 ${isLocked
                          ? "opacity-75 cursor-default bg-paper-2/40"
                          : isSelected
                            ? "bg-accent-soft/60 hover:bg-accent-soft/80"
                            : "hover:bg-paper-2"
                          }`}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <div className="min-w-0 pr-2">
                          <b className="block text-[13.5px] font-semibold text-ink">{addon.name}</b>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span
                            className={`font-mono text-[12px] font-semibold ${isLocked ? "text-mint font-medium" : "text-ink"
                              }`}
                          >
                            {isLocked ? "Included" : `+${fmt(addon.price)}`}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-md border transition-all ${isSelected
                              ? isLocked
                                ? "bg-ink border-ink text-paper"
                                : "bg-accent border-accent text-paper"
                              : "border-line-2 bg-paper"
                              }`}
                          >
                            {isSelected && <Check className="h-3 w-3 stroke-[2.5]" />}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Calculation Details & Result Card */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px] items-start">
          {/* Left specification breakdown */}
          <div className="rounded-[20px] border border-line bg-paper-2/40 p-5 sm:p-7">
            {/* Top Stat Pills */}
            <div className="grid grid-cols-3 gap-3 pb-6 border-b border-line">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Base
                </div>
                <div className="mt-1 font-mono text-[15px] sm:text-[18px] md:text-[20px] font-semibold text-ink">
                  {fmt(currentService.price)}
                </div>
                <div className="mt-0.5 truncate text-[12px] text-ink-soft">
                  {currentService.name}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Extras
                </div>
                <div className="mt-1 font-mono text-[15px] sm:text-[18px] md:text-[20px] font-semibold text-ink">
                  {fmt(addTotal)}
                </div>
                <div className="mt-0.5 text-[12px] text-ink-soft">
                  {paidSelectedAddons.length}{" "}
                  {paidSelectedAddons.length === 1 ? "feature" : "features"}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Size
                </div>
                <div className="mt-1 font-mono text-[15px] sm:text-[18px] md:text-[20px] font-semibold text-ink">
                  ×{currentScope.mult.toFixed(1)}
                </div>
                <div className="mt-0.5 truncate text-[12px] text-ink-soft">{currentScope.name}</div>
              </div>
            </div>

            {/* Plan inclusions */}
            <div className="pt-6">
              <h4 className="text-[17px] font-semibold tracking-tight text-ink">
                {currentService.name} · {currentScope.name} plan
              </h4>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {tierFeatures.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink-2"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Selected extras section */}
            {(includedSelectedAddons.length > 0 || paidSelectedAddons.length > 0) && (
              <div className="mt-6 border-t border-line pt-5">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Your Extras Spec
                </div>
                <ul className="grid grid-cols-1 gap-2">
                  {includedSelectedAddons.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between text-[13.5px] text-ink-2"
                    >
                      <span className="flex items-center gap-2">
                        <Check className="h-3 w-3 text-mint" />
                        <span>{item.name}</span>
                      </span>
                      <span className="font-mono text-[11.5px] uppercase tracking-wider text-mint font-medium">
                        Included in tier
                      </span>
                    </li>
                  ))}
                  {paidSelectedAddons.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between text-[13.5px] text-ink-2"
                    >
                      <span className="flex items-center gap-2">
                        <Check className="h-3 w-3 text-accent" />
                        <span>{item.name}</span>
                      </span>
                      <span className="font-mono text-[12.5px] font-semibold text-ink">
                        +{fmt(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right result / estimated investment dark card */}
          <div className="sticky top-28 md:top-24 flex flex-col justify-between rounded-[22px] hairline-grid-dark bg-ink p-6 sm:p-7 text-paper shadow-[0_40px_90px_-30px_rgba(16,16,16,0.7)]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper/70">
                <Sparkles className="h-3 w-3 text-accent" />
                Estimated Investment
              </div>

              <div className="mt-4">
                <div className="text-[12px] uppercase tracking-widest font-mono text-paper/40">
                  Target Project Range (±10%)
                </div>
                <div className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={`${currency}-${lo}-${hi}`}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      {fmt(lo)} – {fmt(hi)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-paper/15" />

              <div className="space-y-2 text-[13px] text-paper/70">
                <div className="flex justify-between">
                  <span>Selected Service:</span>
                  <span className="font-medium text-paper">{currentService.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Deployment Tier:</span>
                  <span className="font-medium text-paper">{currentScope.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Addon Features:</span>
                  <span className="font-medium text-paper">
                    {paidSelectedAddons.length + includedSelectedAddons.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleCtaClick}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[14px] font-semibold text-ink transition-all duration-300 hover:bg-paper-2 hover:shadow-[0_16px_40px_-14px_rgba(251,250,248,0.5)] active:scale-[0.98]"
              >
                <span>{CALCULATOR_CONFIG.cta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer info line */}
        {ctaMessage && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-ink-soft text-[13px]">
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {ctaMessage}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
