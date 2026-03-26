import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { PageHeader } from "@/components/ui/PageHeader"
import { siteConfig } from "@/data/siteConfig"
import { Users2, ShieldCheck, Target, Zap, Award, CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHeader
          title="Authoritative Facilitation for High-Stakes Virtual Strategy"
          subtitle="Our Firm"
          description="Bleu Round Table LLC is more than a virtual meeting service. We are a dedicated professional hub providing the structural depth and elite facilitation required for meaningful business outcomes."
        />

        {/* Who We Serve Section */}
        <section className="py-24 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeader
                  title="Who We Serve"
                  subtitle="Strategic Partnerships"
                  align="left"
                  className="mb-8"
                />
                <p className="text-lg text-slate-600 mb-8">
                  We partner with organizations and leaders who recognize that virtual collaboration 
                  requires more than just a software connection—it requires elite facilitation and 
                  professional structure.
                </p>
                <div className="space-y-4">
                  {[
                    "Executive Leadership Teams seeking alignment",
                    "Independent Consultants scaling their reach",
                    "Distributed Organizations prioritizing culture",
                    "Strategic Committees managing complex projects",
                    "Professional Networks hosting curated roundtables"
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-3">
                      <CheckCircle2 className="text-accent w-5 h-5 flex-shrink-0" />
                      <span className="text-primary font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-square rounded-3xl bg-primary overflow-hidden shadow-2xl relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20 opacity-90" />
                  <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                    <div>
                      <Target className="text-accent w-20 h-20 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-white mb-4">Outcome-Driven</h3>
                      <p className="text-slate-300">We focus on the results of your strategic sessions, not just the technology used to host them.</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10" />
              </div>
            </div>
          </Container>
        </section>

        {/* Our Approach Section */}
        <section className="py-24 bg-slate-50">
          <Container>
            <SectionHeader
              title="Our Strategic Approach"
              subtitle="The Bleu Method"
              description="Our process ensures that every virtual engagement is high-performance, structured, and results-oriented."
              className="mb-16"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  title: "Pre-Session Alignment",
                  text: "We collaborate with stakeholders before the engagement to define clear objectives and expected outcomes.",
                  icon: Zap
                },
                {
                  title: "Elite Facilitation",
                  text: "Our sessions are led with professional authority, ensuring focused dialogue and balanced participation.",
                  icon: ShieldCheck
                },
                {
                  title: "Tactical Synthesis",
                  text: "We provide comprehensive post-session artifacts that synthesize insights into actionable tactical steps.",
                  icon: Award
                }
              ].map((item) => (
                <div key={item.title} className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary">
                    <item.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Why Bleu & Professional Standards */}
        <section className="py-24 bg-primary text-white overflow-hidden relative">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Why Bleu Round Table?</h2>
                <div className="w-20 h-1 bg-accent mx-auto" />
                <p className="text-xl text-slate-300 leading-relaxed">
                  In a world of generic virtual meetings, we provide the elite alternative. 
                  Our standards are built on U.S. corporate excellence and a deep understanding of 
                  professional strategic growth.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left bg-white/5 p-12 rounded-3xl backdrop-blur-sm border border-white/10">
                <div>
                  <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-4">Professional Standards</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent w-5 h-5 mt-0.5 shrink-0" />
                      <p className="text-sm">Confidentiality and non-disclosure as standard practice.</p>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent w-5 h-5 mt-0.5 shrink-0" />
                      <p className="text-sm">Centralized U.S. time-zone professional coordination.</p>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-4">Business Integrity</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent w-5 h-5 mt-0.5 shrink-0" />
                      <p className="text-sm">Verified professional business entity (LLC) based in Ohio.</p>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent w-5 h-5 mt-0.5 shrink-0" />
                      <p className="text-sm">Transparent session review and confirmation process.</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
