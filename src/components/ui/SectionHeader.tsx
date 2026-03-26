import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = "center",
  className,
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
        <span className="text-accent font-semibold tracking-wider uppercase text-sm">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="max-w-3xl text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
