import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Button } from "@/components/ui/Button"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"

const upcomingEvents = [
  {
    id: 1,
    title: "Virtual Leadership Roundtable",
    date: "April 15, 2026",
    time: "2:00 PM - 3:30 PM EST",
    description: "An exclusive discussion for senior leaders on navigating organizational change in a hybrid work environment.",
    type: "Roundtable",
  },
  {
    id: 2,
    title: "Strategic Growth Discussion",
    date: "April 22, 2026",
    time: "11:00 AM - 12:30 PM EST",
    description: "Join us for a deep dive into scalable business strategies for the 2026 fiscal year.",
    type: "Strategy Session",
  },
  {
    id: 3,
    title: "Professional Collaboration Session",
    date: "May 05, 2026",
    time: "1:00 PM - 2:30 PM EST",
    description: "A facilitated networking and collaboration session for independent professionals and small teams.",
    type: "Collaboration",
  },
  {
    id: 4,
    title: "Business Insight Webinar",
    date: "May 12, 2026",
    time: "3:00 PM - 4:00 PM EST",
    description: "Expert-led webinar focusing on the latest trends in digital transformation and process optimization.",
    type: "Webinar",
  },
]

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-slate-50 border-b">
          <Container>
            <div className="max-w-3xl">
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">
                Stay Connected
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Upcoming Events & Webinars
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Join our structured virtual sessions to gain insights, share perspectives, and connect with other professionals.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-24">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider">
                        {event.type}
                      </span>
                      <div className="flex items-center text-slate-400 text-xs">
                        <Calendar size={14} className="mr-1" />
                        {event.date}
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                      {event.title}
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-8">
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1 text-accent" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin size={14} className="mr-1 text-accent" />
                        Virtual (Meeting link provided)
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/booking">Register Now</Link>
                  </Button>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Custom Event CTA */}
        <section className="py-24 bg-primary text-white">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Want to host a private event?</h2>
              <p className="text-lg text-slate-300 mb-10">We provide private roundtable facilitation and custom webinar solutions for organizations of all sizes.</p>
              <Button size="lg" variant="accent" asChild>
                <Link href="/contact" className="group">
                   Inquire About Private Events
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
