import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

export function Intro() {
  const highlights = [
    "U.S.-based Professional Services",
    "Meaningful Virtual Collaboration",
    "Tailored Consulting Solutions",
    "Coaching & Mentorship",
  ]

  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              title="A Professional Hub for Virtual Strategic Engagement"
              subtitle="Trusted Business Overview"
              align="left"
              description="Bleu Round Table LLC is a U.S.-based professional services company focused on meaningful virtual collaboration, business conversations, coaching, and online strategic engagement."
              className="mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-medium text-primary">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-3xl bg-primary shadow-2xl overflow-hidden relative flex items-center justify-center group">
              <Image 
                src="/images/Business-Consulting.jpg"
                alt="Professional Business Consulting"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-[1px] group-hover:bg-primary/50 transition-colors duration-500" />
              <div className="relative z-10 text-center p-8">
                <p className="text-white text-xl md:text-2xl font-serif italic mb-4 drop-shadow-lg">"Strategy without collaboration is just a plan. With us, it becomes a reality."</p>
                <div className="w-12 h-0.5 bg-accent mx-auto mb-4" />
                <p className="text-white font-bold tracking-widest uppercase text-xs opacity-80">Bleu Round Table LLC</p>
              </div>
            </div>
            {/* Soft decoration */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </Container>
    </section>
  )
}
