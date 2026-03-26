"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { PageHeader } from "@/components/ui/PageHeader"
import { Button } from "@/components/ui/Button"
import { siteConfig } from "@/data/siteConfig"
import { CheckCircle2, Calendar, Clock, User, Mail, MessageSquare, Phone, Briefcase } from "lucide-react"
import Link from "next/link"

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
        <PageHeader
          title="Reserve Your Strategic Session"
          subtitle="Booking & Coordination"
          description="Secure your professional virtual engagement with our elite facilitation team. We ensure every detail is managed for your strategic success."
        />

        <section className="py-24 relative overflow-hidden">
          {/* Decorative Background Patterns */}
          <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.15]" 
               style={{ backgroundImage: 'radial-gradient(#0A192F 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
          <div className="absolute top-1/4 -right-64 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />

          <Container>
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[800px]">
                
                {/* Left Sidebar: Process & Support (Dark) */}
                <div className="lg:col-span-4 bg-primary p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
                  {/* Decorative element in sidebar */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  
                  <div className="relative z-10 space-y-12">
                    <div>
                      <h3 className="text-2xl font-bold mb-4">Our Booking Process</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        We review every inquiry to ensure we are the right strategic fit for your needs. 
                        Expect a response within <span className="text-white font-bold">1–2 business days</span>.
                      </p>
                    </div>

                    <div className="space-y-8">
                      {[
                        { title: "Requirement Review", desc: "Detailed audit of your goals." },
                        { title: "Elite Availability Match", desc: "Coordinating with our lead facilitators." },
                        { title: "Pre-Session Consultation", desc: "Alignment call to finalize agenda." },
                        { title: "Confirmation", desc: "Secure documentation & access details." }
                      ].map((step, idx) => (
                        <div key={step.title} className="flex items-start space-x-4 group">
                          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold text-accent shrink-0 group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                            0{idx + 1}
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm mb-1">{step.title}</h4>
                            <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-8 border-t border-white/10">
                      <div className="flex items-center space-x-3 text-emerald-400 bg-white/5 px-6 py-4 rounded-2xl border border-white/5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-[0.2em]">Active Availability</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 pt-8 border-t border-white/10 relative z-10">
                    <h4 className="font-bold text-white mb-3 flex items-center">
                      <MessageSquare size={18} className="mr-2 text-accent" />
                      Direct Support
                    </h4>
                    <p className="text-xs text-slate-400 mb-4">For immediate inquiries or special corporate requests.</p>
                    <a href={`mailto:${siteConfig.email}`} 
                       className="inline-flex items-center text-accent text-sm font-bold hover:text-white transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Right Side: Form (Content) */}
                <div className="lg:col-span-8 p-10 md:p-16 bg-white relative">
                  {isSubmitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
                      <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-4 shadow-inner">
                        <CheckCircle2 size={48} />
                      </div>
                      <div className="space-y-4">
                        <h2 className="text-4xl font-bold text-primary">Request Received</h2>
                        <p className="text-lg text-slate-500 leading-relaxed max-w-md mx-auto">
                          Our team has been notified. We will review your requirements and be in touch within one business day.
                        </p>
                      </div>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline" size="lg" className="rounded-2xl px-12">
                        Back to Booking
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-10">
                      <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-primary">Session Details</h3>
                        <p className="text-slate-500">Provide the following information to begin your engagement.</p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <User size={14} className="mr-2 text-accent" /> Full Name
                            </label>
                            <input 
                              required
                              type="text" 
                              placeholder="John Smith"
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium placeholder:text-slate-400"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <Mail size={14} className="mr-2 text-accent" /> Email Address
                            </label>
                            <input 
                              required
                              type="email" 
                              placeholder="jsmith@corporate.com"
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium placeholder:text-slate-400"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <Phone size={14} className="mr-2 text-accent" /> Phone Number
                            </label>
                            <input 
                              required
                              type="tel" 
                              placeholder="+1 (555) 000-0000"
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium placeholder:text-slate-400"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <Briefcase size={14} className="mr-2 text-accent" /> Desired Service
                            </label>
                            <select 
                              required
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xlmns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_1rem_center] bg-no-repeat appearance-none"
                            >
                              <option value="">Select a professional service</option>
                              {siteConfig.services.map(s => (
                                <option key={s.id} value={s.id}>{s.title}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <Calendar size={14} className="mr-2 text-accent" /> Preferred Date
                            </label>
                            <input 
                              required
                              type="date" 
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                              <Clock size={14} className="mr-2 text-accent" /> Preferred Time
                            </label>
                            <input 
                              required
                              type="time" 
                              className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-sm font-bold text-primary tracking-wide flex items-center">
                            <MessageSquare size={14} className="mr-2 text-accent" /> Engagement Notes
                          </label>
                          <textarea 
                            rows={4}
                            placeholder="Please provide initial context or specific goals for your requested session..."
                            className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium placeholder:text-slate-400"
                          ></textarea>
                        </div>

                        <div className="space-y-6 pt-4">
                          <Button type="submit" size="lg" className="w-full h-16 rounded-2xl text-lg font-bold shadow-xl shadow-primary/10 hover:shadow-2xl hover:shadow-primary/20 transition-all">
                            Submit Session Request
                          </Button>

                          {/* SMS Compliance Checkbox */}
                          <div className="p-6 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex items-start space-x-4 shadow-sm">
                            <input 
                              required
                              type="checkbox" 
                              id="sms-consent"
                              className="mt-1 w-5 h-5 rounded border-slate-300 text-accent focus:ring-accent accent-accent shrink-0 cursor-pointer"
                            />
                            <label htmlFor="sms-consent" className="text-[11px] md:text-xs text-slate-500 leading-relaxed cursor-pointer select-none">
                              I agree to receive SMS text messages from {siteConfig.name} regarding my inquiry. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out. Reply HELP for more information. See our <Link href="/privacy-policy" className="text-accent underline font-medium hover:text-accent/80 transition-colors">Privacy Policy</Link>.
                            </label>
                          </div>
                        </div>
                      </form>
                    </div>
                  )}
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
