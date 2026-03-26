import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  innerClassName?: string
  variant?: "light" | "dark"
}

export function Logo({ className, innerClassName, variant = "dark" }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center space-x-3 group", className)}>
      <div className={cn(
        "relative w-10 h-10 flex items-center justify-center rounded-xl font-bold text-xl overflow-hidden transition-all duration-500 group-hover:rounded-2xl group-hover:scale-105",
        variant === "dark" ? "bg-primary text-white" : "bg-white text-primary",
        innerClassName
      )}>
        {/* Monogram Background Decoration */}
        <div className={cn(
          "absolute top-0 right-0 w-full h-full opacity-60",
          variant === "dark" ? "bg-gradient-to-br from-accent/40 to-transparent" : "bg-gradient-to-br from-accent/20 to-transparent"
        )} />
        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-accent/30 blur-sm" />
        
        <span className="relative z-10 font-serif translate-y-[-1px]">B</span>
        <span className="relative z-10 text-accent font-serif translate-y-[1px] -ml-0.5">R</span>
      </div>
      <div className="flex flex-col">
        <span className={cn(
          "font-bold tracking-tight text-lg leading-none uppercase",
          variant === "dark" ? "text-primary" : "text-white"
        )}>
          Bleu Round Table
        </span>
        <span className="text-accent text-[10px] font-bold tracking-[0.2em] uppercase mt-1 leading-none">
          Professional Services
        </span>
      </div>
    </Link>
  )
}
