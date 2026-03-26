import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { ShieldCheck, Zap, Globe2, MessageSquareMore, Award } from "lucide-react"

const features = [
  {
    title: "Professional Approach",
    description: "We maintain the highest standards of professionalism in every virtual engagement.",
    icon: ShieldCheck,
  },
  {
    title: "Structured Online Sessions",
    description: "Our sessions are meticulously planned to ensure maximum productivity and focus.",
    icon: Zap,
  },
  {
    title: "Flexible Virtual Collaboration",
    description: "Connect from anywhere. Our platform supports diverse collaborative needs.",
    icon: Globe2,
  },
  {
    title: "Reliable Communication",
    description: "Clear, concise, and dependable communication throughout our partnership.",
    icon: MessageSquareMore,
  },
  {
    title: "Business-focused Solutions",
    description: "Every session is designed with your specific business goals in mind.",
    icon: Award,
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <SectionHeader
              title="Why Industry Leaders Choose Us"
              subtitle="The Bleu Round Table Advantage"
              align="left"
              description="We combine years of professional expertise with cutting-edge virtual collaboration tools to deliver unmatched value."
              className="mb-8"
            />
            <div className="p-8 rounded-2xl bg-accent/5 border border-accent/10">
              <p className="text-primary italic font-medium leading-relaxed">
                "Our collective mission is to create a professional environment where growth and strategy are the priority, regardless of physical location."
              </p>
              <p className="mt-4 font-bold text-primary">— The Bleu Round Table Team</p>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col space-y-4 p-6 rounded-xl border border-slate-100 hover:border-accent/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <feature.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-primary">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
