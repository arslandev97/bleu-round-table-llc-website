import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Search, MessageSquare, CheckCircle, BarChart3, Target, CalendarRange } from "lucide-react"

const steps = [
  {
    title: "1. Inquiry & Alignment",
    description: "Submit your session requirements. We review each inquiry to ensure our strategic frameworks align with your specific professional objectives.",
    icon: Search,
  },
  {
    title: "2. Strategic Preparation",
    description: "Our team coordinates with your stakeholders to define the session structure, key inquiry areas, and desired tactical outcomes.",
    icon: Target,
  },
  {
    title: "3. Elite Facilitation",
    description: "Your session is conducted within our premium virtual hub, led by professional facilitators who ensure focused, high-impact dialogue.",
    icon: MessageSquare,
  },
  {
    title: "4. Tactical Synthesis",
    description: "Receive comprehensive post-session documentation that synthesizes collective insights into clear, actionable next steps.",
    icon: BarChart3,
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
      
      <Container>
        <SectionHeader
          title="The Facilitation Process"
          subtitle="Our Methodology"
          align="center"
          description="A structured four-step approach designed to move from strategic inquiry to professional results."
          className="mb-16"
          dark
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, index) => (
            <div 
                key={step.title} 
                className="relative p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 group"
            >
              {/* Connecting line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-white/10 z-0" />
              )}
              
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                <step.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-accent transition-colors">
                {step.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <div className="inline-flex items-center space-x-6 px-8 py-4 rounded-2xl bg-white/5 border border-white/10">
                <CalendarRange className="text-accent shrink-0" size={24} />
                <p className="text-sm text-slate-300">Typical lead time for session preparation: <span className="text-white font-bold">5–7 business days</span></p>
            </div>
        </div>
      </Container>
    </section>
  )
}
