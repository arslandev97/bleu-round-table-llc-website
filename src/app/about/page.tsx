import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { siteConfig } from "@/data/siteConfig"
import { Target, Eye, Users2, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-20 bg-slate-50 border-b">
          <Container>
            <div className="max-w-3xl">
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">
                Our Story
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                About Bleu Round Table LLC
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Bleu Round Table LLC exists to provide professional virtual engagement spaces where ideas, strategy, leadership, collaboration, and growth conversations can happen effectively.
              </p>
            </div>
          </Container>
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-10 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Target size={24} />
                </div>
                <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
                <p className="text-slate-600 leading-relaxed">
                  To facilitate high-impact virtual collaborations that empower professionals and organizations to achieve their strategic objectives through structured dialogue and expert consulting.
                </p>
              </div>
              <div className="p-10 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-6">
                  <Eye size={24} />
                </div>
                <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
                <p className="text-slate-600 leading-relaxed">
                  To be the premier global destination for virtual roundtable discussions and strategic consulting, bridging the gap between physical distance and meaningful professional growth.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Excellence Section */}
        <section className="py-24 bg-primary text-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <SectionHeader
                  title="Professional Excellence"
                  subtitle="Our Standards"
                  align="left"
                  className="text-white mb-8"
                />
                <h3 className="text-2xl font-bold mb-4">{siteConfig.name}</h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Bleu Round Table LLC was established to address the growing need for high-quality, structured virtual engagement spaces. We bring years of collective expertise in business strategy and professional development to every session.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Our firm has become a trusted partner for organizations seeking to navigate the complexities of remote collaboration without sacrificing depth, detail, or professionalism.
                </p>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-square max-w-md mx-auto rounded-2xl bg-white/10 flex items-center justify-center relative overflow-hidden group">
                   <Users2 size={120} className="text-accent/40 group-hover:scale-110 transition-transform duration-500" />
                   <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                   <div className="absolute bottom-6 left-6">
                      <p className="text-xl font-bold">{siteConfig.name}</p>
                      <p className="text-accent text-sm">Professional Virtual Consulting</p>
                   </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Why the company exists */}
        <section className="py-24">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeader
                title="What Sets Us Apart"
                subtitle="Our Why"
                description="We believe that the future of business is virtual, but it must remain deeply human and highly professional."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
                <div className="flex space-x-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">Integrity First</h4>
                    <p className="text-slate-600 text-sm">We operate with transparency and hold ourselves to the highest ethical standards in every session.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">Excellence in Facilitation</h4>
                    <p className="text-slate-600 text-sm">Our sessions are not just meetings; they are expertly facilitated experiences designed for results.</p>
                  </div>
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
