import { cn } from "@workspace/ui/lib/utils"

type BrandLogoProps = {
  className?: string
  variant?: "dark" | "light"
  showTagline?: boolean
}

export function BrandLogo({
  className,
  variant = "dark",
  showTagline = true,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="bg-brand text-brand-foreground relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm">
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className="size-6"
          fill="none"
        >
          <path
            d="M6 25.5 14.5 9 21 21.5 25.5 13 34 30"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 32h28"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.15rem] font-bold tracking-tight sm:text-xl",
            variant === "light" ? "text-white" : "text-steel"
          )}
        >
          Mundial
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-semibold tracking-[0.2em] uppercase",
              variant === "light" ? "text-white/60" : "text-muted-foreground"
            )}
          >
            Telhas e Bobinas
          </span>
        ) : null}
      </span>
    </span>
  )
}
