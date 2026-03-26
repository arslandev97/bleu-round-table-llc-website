import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: "left" | "center"
  className?: string
  dark?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = "center",
  className,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col space-y-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {subtitle && (
        <span className={cn(
          "font-semibold tracking-wider uppercase text-sm",
          dark ? "text-accent" : "text-accent"
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-3xl md:text-5xl font-bold tracking-tight",
        dark ? "text-white" : "text-primary"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "max-w-3xl text-lg leading-relaxed",
          dark ? "text-slate-300" : "text-slate-600"
        )}>
          {description}
        </p>
      )}
    </div>
  )
}
