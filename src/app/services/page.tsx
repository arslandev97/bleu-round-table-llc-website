import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Button } from "@/components/ui/Button"
import { siteConfig } from "@/data/siteConfig"
import Link from "next/link"
import Image from "next/image"
import { 
  Briefcase, 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  MessageSquare, 
  MonitorPlay,
  ArrowRight
} from "lucide-react"

const iconMap = {
  Briefcase,
  LayoutDashboard,
  Users,
  GraduationCap,
  MessageSquare,
  MonitorPlay,
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-20 bg-primary text-white">
          <Container>
            <div className="max-w-3xl">
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">
                Premium Solutions
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Our Professional Virtual Services
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                Comprehensive virtual solutions designed to help you connect, strategize, and grow in a digital-first world.
              </p>
            </div>
          </Container>
        </section>

        {/* Detailed Services */}
        <section className="py-24">
          <Container>
            <div className="space-y-24">
              {siteConfig.services.map((service, index) => {
                const IconComponent = iconMap[service.icon as keyof typeof iconMap]
                const isEven = index % 2 === 0

                return (
                  <div 
                    key={service.id} 
                    id={service.id}
                    className={`flex flex-col lg:flex-row items-center gap-16 scroll-mt-24`}
                  >
                    <div className={`flex-1 space-y-6 ${!isEven ? 'lg:order-2' : ''}`}>
                      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6">
                        {IconComponent && <IconComponent size={32} />}
                      </div>
                      <h2 className="text-3xl font-bold text-primary">{service.title}</h2>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        {service.longDescription}
                      </p>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-slate-600">Expertly facilitated sessions</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-slate-600">Tailored action plans</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-slate-600">Comprehensive post-session documentation</span>
                        </li>
                      </ul>
                      <Button size="lg" asChild>
                        <Link href="/booking">Book This Service</Link>
                      </Button>
                    </div>
                    <div className={`flex-1 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="aspect-[4/3] rounded-3xl bg-slate-100 relative overflow-hidden group shadow-2xl">
                         {service.image ? (
                           <Image
                             src={service.image}
                             alt={service.title}
                             fill
                             className="object-cover group-hover:scale-105 transition-transform duration-700"
                           />
                         ) : (
                           <div className="absolute inset-0 flex items-center justify-center">
                              <IconComponent size={120} className="text-slate-200" />
                           </div>
                         )}
                         <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                         <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                            <span className="text-xs font-bold text-primary tracking-widest uppercase">Professional</span>
                         </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Container>
        </section>

        {/* Global CTA */}
        <section className="py-24 bg-slate-50 border-t">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-primary mb-6">Need a custom virtual solution?</h2>
              <p className="text-lg text-slate-600 mb-10">We can tailor our facilitation and consulting services to meet your specific organizational needs.</p>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact" className="group">
                   Contact Our Team
                   <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
