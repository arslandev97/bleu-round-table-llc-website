import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { User, Users, Building2, Globe2, Briefcase } from "lucide-react"

const supportGroups = [
  {
    title: "Independent Professionals",
    description: "Tailored strategic support for consultants, freelancers, and independent experts seeking to scale their virtual presence.",
    icon: User,
  },
  {
    title: "Business Leaders",
    description: "High-level strategy and facilitated discussions for executives, founders, and decision-makers in growth-oriented industries.",
    icon: Briefcase,
  },
  {
    title: "Growing Teams",
    description: "Structured collaboration sessions designed to align purpose and process for teams navigating rapid internal growth.",
    icon: Users,
  },
  {
    title: "Remote Organizations",
    description: "Foundational virtual hub consulting for companies operating with fully distributed or hybrid professional workforces.",
    icon: Globe2,
  },
  {
    title: "Collaborative Teams",
    description: "Facilitated roundtable engagements for projects requiring high-intensity coordination and cross-functional expertise.",
    icon: Building2,
  },
]

export function WhoWeSupport() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader
          title="Who We Support"
          subtitle="Direct Strategic Impact"
          description="We partner with individuals and organizations that demand excellence, structure, and depth in their professional virtual interactions."
          className="mb-16"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportGroups.map((group, index) => (
            <div 
                key={group.title} 
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-accent/10 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <group.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {group.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {group.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
