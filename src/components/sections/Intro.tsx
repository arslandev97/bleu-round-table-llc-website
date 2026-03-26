import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

export function Intro() {
  const highlights = [
    "U.S.-based Strategic Hub",
    "Elite Virtual Facilitation",
    "Outcome-Driven Consulting",
    "High-Stakes Management",
  ]

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader
              title="An Authoritative Hub for Strategic Engagement"
              subtitle="Professional Overview"
              align="left"
              description="Bleu Round Table LLC facilitates the sophisticated virtual environments required for executive-level collaboration, strategic planning, and professional growth."
              className="mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center space-x-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group hover:border-accent/20 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold text-primary uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-[3rem] bg-primary shadow-2xl overflow-hidden relative flex items-center justify-center group border-[12px] border-white ring-1 ring-slate-100">
              <Image 
                src="/images/Business-Consulting.jpg"
                alt="Professional Business Consulting"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-[1px] group-hover:bg-primary/50 transition-colors duration-700" />
              <div className="relative z-10 text-center p-8 lg:p-12">
                <p className="text-white text-xl md:text-2xl font-serif italic mb-6 drop-shadow-lg leading-relaxed">
                    "Strategy without collaboration is just a plan. <br className="hidden md:block" /> 
                    With us, it becomes a reality."
                </p>
                <div className="w-16 h-1 bg-accent mx-auto mb-6" />
                <p className="text-white font-bold tracking-[0.25em] uppercase text-[10px] opacity-80">
                    The Bleu Standard
                </p>
              </div>
            </div>
            {/* Soft decoration */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </Container>
    </section>
  )
}
