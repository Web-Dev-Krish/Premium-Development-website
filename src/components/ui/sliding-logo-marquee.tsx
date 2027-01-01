import React from "react"

export interface SlidingLogoMarqueeProps {
  children: React.ReactNode
  direction?: "left" | "right"
  speed?: "fast" | "normal" | "slow"
  pauseOnHover?: boolean
  className?: string
}

export function SlidingLogoMarquee({
  children,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className = "",
}: SlidingLogoMarqueeProps) {
  const duration =
    speed === "fast" ? "22s" : speed === "slow" ? "55s" : "36s"

  return (
    <div
      className={`group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <ul
        className={`flex w-max shrink-0 items-center gap-10 sm:gap-16 ${
          direction === "right"
            ? "animate-marquee-reverse"
            : "animate-marquee"
        } ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
        style={{ animationDuration: duration }}
      >
        {children}
        {children}
      </ul>
    </div>
  )
}
