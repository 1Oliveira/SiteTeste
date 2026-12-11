import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  tone?: "dark" | "light"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow ? (
        <span className="text-brand inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase">
          <span className="bg-brand h-px w-8" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-3xl leading-[1.08] font-bold text-balance sm:text-4xl lg:text-[2.65rem]",
          tone === "dark" ? "text-white" : "text-steel"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-pretty sm:text-lg",
            tone === "dark" ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
