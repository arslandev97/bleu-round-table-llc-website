import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Bleu Round Table completely transformed our approach to virtual strategy. The sessions are highly structured and incredibly productive.",
    author: "Sarah J.",
    role: "COO, Tech Innovations Inc.",
  },
  {
    quote: "The roundtable discussions were a game-changer for our team. The facilitation provided by Ralph and his team is top-tier.",
    author: "David M.",
    role: "Director of Strategy, Global Co.",
  },
  {
    quote: "Professional, reliable, and effective. The virtual consulting services provided exactly what we needed to scale our operations.",
    author: "Michael R.",
    role: "Founder, Growth Partners",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <Container>
        <SectionHeader
          title="What Our Clients Say"
          subtitle="Success Stories"
          description="Hear from the businesses and professionals who have leveraged our virtual services for growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="p-8 rounded-2xl bg-white shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <Quote className="text-accent w-10 h-10 mb-4 opacity-50" />
                <p className="text-slate-600 italic leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {t.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-primary">{t.author}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
