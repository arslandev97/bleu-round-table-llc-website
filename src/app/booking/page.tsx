"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Button } from "@/components/ui/Button"
import { siteConfig } from "@/data/siteConfig"
import { CheckCircle2, Calendar, Clock, User, Mail, MessageSquare, Phone, Briefcase } from "lucide-react"

export default function BookingPage() {
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    // Scroll to success message
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-slate-50 border-b">
          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">
                Schedule Now
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Book a Session
              </h1>
              <p className="text-lg text-slate-600">
                Ready to take your business to the next level? Fill out the form below to request a professional virtual session with Bleu Round Table LLC.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-24">
          <Container>
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Left Side: Benefits */}
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-4">Why Book With Us?</h3>
                  <ul className="space-y-4">
                    {[
                      "Expert Facilitation",
                      "Actionable Insights",
                      "Structured Environment",
                      "Convenient Virtual Format",
                      "Tailored Approach",
                    ].map((item) => (
                      <li key={item} className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                        <span className="text-sm text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 rounded-2xl bg-primary text-white">
                  <h4 className="font-bold mb-2">Need Help?</h4>
                  <p className="text-sm text-slate-300 mb-4">Contact us directly for special requests or custom sessions.</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-accent text-sm font-bold hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <div className="p-12 rounded-3xl bg-white border border-slate-100 shadow-xl text-center space-y-6 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto">
                      <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-primary">Request Sent!</h2>
                    <p className="text-slate-600 leading-relaxed">
                      Thank you for your interest. We have received your request and will get back to you within 24 hours to confirm your session.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Request
                    </Button>
                  </div>
                ) : (
                  <div className="p-8 md:p-12 rounded-3xl bg-white border border-slate-100 shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <User size={16} className="text-slate-400" />
                            <span>Full Name</span>
                          </label>
                          <input 
                            required
                            type="text" 
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <Mail size={16} className="text-slate-400" />
                            <span>Email Address</span>
                          </label>
                          <input 
                            required
                            type="email" 
                            placeholder="john@example.com"
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <Phone size={16} className="text-slate-400" />
                            <span>Phone Number</span>
                          </label>
                          <input 
                            required
                            type="tel" 
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <Briefcase size={16} className="text-slate-400" />
                            <span>Service Type</span>
                          </label>
                          <select 
                            required
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all bg-white"
                          >
                            <option value="">Select a service</option>
                            {siteConfig.services.map(s => (
                              <option key={s.id} value={s.id}>{s.title}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <Calendar size={16} className="text-slate-400" />
                            <span>Preferred Date</span>
                          </label>
                          <input 
                            required
                            type="date" 
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary flex items-center space-x-2">
                            <Clock size={16} className="text-slate-400" />
                            <span>Preferred Time</span>
                          </label>
                          <input 
                            required
                            type="time" 
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary flex items-center space-x-2">
                          <MessageSquare size={16} className="text-slate-400" />
                          <span>Message / Notes</span>
                        </label>
                        <textarea 
                          rows={4}
                          placeholder="Tell us more about your needs..."
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        ></textarea>
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        Request a Session
                      </Button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
