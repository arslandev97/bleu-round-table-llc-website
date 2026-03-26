import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"

const steps = [
  {
    number: "01",
    title: "Choose a Service",
    description: "Browse our premium virtual services and select the one that fits your needs.",
  },
  {
    number: "02",
    title: "Request a Session",
    description: "Fill out our quick booking form with your preferred date and time.",
  },
  {
    number: "03",
    title: "Receive Confirmation",
    description: "Our team will review your request and send a formal confirmation and meeting link.",
  },
  {
    number: "04",
    title: "Join Virtually",
    description: "Connect from anywhere and enjoy a professional, structured online engagement.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <Container>
        <SectionHeader
          title="Our Seamless Process"
          subtitle="How It Works"
          description="We've streamlined our engagement process to be as efficient and professional as possible."
          className="text-white mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector lines (desktop only) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-accent/20 -z-0" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-xl mb-6 shadow-xl transform transition-transform group-hover:scale-110">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
