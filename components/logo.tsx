import { cn } from "@/lib/utils"

type LogoProps = {
  /** Optional service name shown under the wordmark, e.g. "Portfolio", "Blog" or "GitHub". */
  service?: string
  className?: string
}

/** Brand logo: "Bishow", with an optional service label underneath, both flush left. */
export default function Logo({ service, className }: LogoProps) {
  return (
    <span className={cn("inline-flex flex-col items-start leading-none", className)}>
      <span className="text-lg font-semibold tracking-tight text-foreground">Bishow</span>
      {service && (
        <span className="ds-label-accent mt-1 text-[0.625rem] leading-none tracking-[0.2em]">
          {service}
        </span>
      )}
    </span>
  )
}
