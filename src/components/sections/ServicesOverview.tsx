import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Button } from "@/components/ui/Button"
import { siteConfig } from "@/data/siteConfig"
import { ArrowRight, Briefcase, LayoutDashboard, Users, GraduationCap, MessageSquare, MonitorPlay } from "lucide-react"
import Link from "next/link"

const iconMap = {
  Briefcase,
  LayoutDashboard,
  Users,
  GraduationCap,
  MessageSquare,
  MonitorPlay,
}

export function ServicesOverview() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeader
            title="Strategic Virtual Solutions"
            subtitle="Premium Services"
            align="left"
            description="Our specialized virtual hub serves as the foundation for high-stakes business consulting and professional collaboration."
            className="mb-0"
          />
          <Button variant="outline" size="lg" asChild className="rounded-xl border-slate-200 text-primary hover:bg-white shrink-0">
            <Link href="/services" className="group">
              View All Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.slice(0, 3).map((service) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            return (
              <div 
                key={service.id} 
                className="group p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link 
                  href={`/services#${service.id}`}
                  className="inline-flex items-center text-accent font-bold text-xs uppercase tracking-[0.2em] group/link"
                >
                  Explore Outcomes
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
