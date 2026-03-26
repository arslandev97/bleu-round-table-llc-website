import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { ShieldCheck, Zap, Globe2, MessageSquareMore, Award, CheckCircle2 } from "lucide-react"

const features = [
  {
    title: "Executive Standards",
    description: "Our facilitators maintain the highest level of professional conduct, ensuring every session meets corporate excellence.",
    icon: ShieldCheck,
  },
  {
    title: "Tactical Depth",
    description: "Every roundtable and session is meticulously structured for maximum output and strategic clarity.",
    icon: Zap,
  },
  {
    title: "Global Reach, Central Standards",
    description: "U.S.-based professional coordination ensuring consistent elite quality for remote teams worldwide.",
    icon: Globe2,
  },
  {
    title: "Synthesized Outcomes",
    description: "We don't just host meetings; we provide comprehensive insight synthesis and actionable documentation.",
    icon: Award,
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              title="The Authoritative Choice for Virtual Strategy"
              subtitle="The Bleu Advantage"
              align="left"
              description="In a crowded digital world, we provide the curated professional environment your high-stakes conversations demand."
              className="mb-8"
            />
            <div className="p-10 rounded-[2.5rem] bg-primary text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-[60px] group-hover:bg-accent/30 transition-colors" />
              <p className="text-lg italic font-serif leading-relaxed relative z-10 mb-6 border-l-4 border-accent pl-6">
                "We provide the structural excellence needed to transform virtual dialogue into meaningful organizational results."
              </p>
              <div className="flex items-center space-x-4 relative z-10">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <CheckCircle2 size={24} />
                </div>
                <p className="font-bold text-sm tracking-widest uppercase">The Bleu Standard</p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex flex-col space-y-4 p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-accent/10 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
