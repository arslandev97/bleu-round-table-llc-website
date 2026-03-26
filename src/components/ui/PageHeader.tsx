import { Container } from "@/components/ui/Container"
import { cn } from "@/lib/utils"

interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
  className?: string
}

export function PageHeader({
  title,
  subtitle,
  description,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("pt-32 pb-24 md:pt-48 md:pb-32 bg-primary text-white relative overflow-hidden", className)}>
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <Container>
        <div className="max-w-4xl">
          {subtitle && (
            <span className="text-accent font-semibold tracking-widest uppercase text-sm mb-4 block">
              {subtitle}
            </span>
          )}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
