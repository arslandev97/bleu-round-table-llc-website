import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { siteConfig } from "@/data/siteConfig"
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

export function ServicesOverview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeader
          title="Our Premium Virtual Services"
          subtitle="What We Offer"
          description="We provide a suite of professional services tailored for the digital era, ensuring your business stays connected and strategic."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            
            return (
              <div
                key={service.id}
                className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-6">
                  {IconComponent && <IconComponent size={24} />}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center text-accent text-sm font-semibold hover:underline"
                >
                  Learn More
                  <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
