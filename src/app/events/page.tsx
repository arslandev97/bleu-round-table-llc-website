import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { PageHeader } from "@/components/ui/PageHeader"
import { Calendar, Users, MapPin, ArrowRight, Clock, Video } from "lucide-react"
import Link from "next/link"

const events = [
  {
    id: 1,
    title: "Quarterly Executive Roundtable: Digital Transformation Strategy",
    date: "April 15, 2026",
    time: "2:00 PM - 4:00 PM EST",
    location: "Virtual Meeting Room",
    description: "An exclusive moderated roundtable for business leaders focusing on the practical application of AI in tactical operations.",
    type: "Roundtable",
    capacity: "Focused Group (12 Spots)",
  },
  {
    id: 2,
    title: "Elite Virtual Facilitation Workshop",
    date: "May 10, 2026",
    time: "10:00 AM - 12:30 PM EST",
    location: "Online Strategy Hub",
    description: "Deep dive into the frameworks and methodologies used by Bleu Round Table to lead high-performance virtual meetings.",
    type: "Workshop",
    capacity: "Professional Cohort",
  },
  {
    id: 3,
    title: "Strategic Alignment Webinar",
    date: "June 02, 2026",
    time: "1:00 PM - 2:00 PM EST",
    location: "Live Stream Hub",
    description: "A comprehensive overview of aligning distributed teams during periods of rapid organizational scaling.",
    type: "Webinar",
    capacity: "Open Enrollment",
  },
]

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Upcoming Strategy & Roundtable Events"
          subtitle="Professional Engagements"
          description="Join our expert-led sessions designed to foster professional growth, strategic clarity, and high-level industry collaboration."
        />

        {/* Events Grid */}
        <section className="py-24 bg-white">
          <Container>
            <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
              {events.map((event) => (
                <div key={event.id} className="group relative bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm hover:shadow-2xl hover:border-accent/10 transition-all duration-500 flex flex-col lg:flex-row gap-12 items-center">
                  <div className="shrink-0">
                    <div className="w-32 h-32 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                      <Calendar size={32} className="mb-2" />
                      <span className="text-xs font-bold uppercase tracking-widest">{event.date.split(' ')[0]} {event.date.split(' ')[1].replace(',', '')}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <span className="px-4 py-1.5 rounded-full bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider">
                        {event.type}
                      </span>
                      <span className="px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
                        {event.capacity}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-primary group-hover:text-accent transition-colors">
                      {event.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                      {event.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                      <div className="flex items-center text-slate-500 text-sm">
                        <Clock className="w-4 h-4 mr-2 text-primary" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-slate-500 text-sm">
                        <Video className="w-4 h-4 mr-2 text-primary" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="shrink-0 w-full lg:w-auto mt-6 lg:mt-0">
                    <Button size="lg" asChild className="w-full lg:w-auto h-14 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                      <Link href="/contact" className="group">
                        Inquire for Invite
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Virtual Hub CTA */}
        <section className="py-24 bg-slate-50 relative overflow-hidden">
          <Container>
            <div className="relative z-10 p-12 lg:p-20 rounded-[3rem] bg-primary text-white shadow-2xl overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12">
               <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
               <div className="max-w-2xl relative z-10">
                 <h2 className="text-3xl md:text-4xl font-bold mb-6">Host a Custom Strategic Event?</h2>
                 <p className="text-lg text-slate-300 leading-relaxed mb-8">
                   We provide the professional structure and facilitation needed to host your own 
                   executive roundtables or organizational town halls in a virtual environment.
                 </p>
                 <Button size="lg" variant="outline" asChild className="bg-transparent border-white/20 text-white hover:bg-white hover:text-primary rounded-2xl">
                   <Link href="/contact">Partner with us</Link>
                 </Button>
               </div>
               <div className="hidden lg:block relative z-10">
                 <div className="w-48 h-48 rounded-full border-2 border-white/10 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border border-accent/20 flex items-center justify-center animate-pulse">
                        <Video size={60} className="text-accent" />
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
