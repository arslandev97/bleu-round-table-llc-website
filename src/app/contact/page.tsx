"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { PageHeader } from "@/components/ui/PageHeader"
import { siteConfig } from "@/data/siteConfig"
import { Mail, MapPin, Globe, Send, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Contact Our Team"
          subtitle="Get In Touch"
          description="Have questions about our services or need a custom solution? Our team is here to help. Reach out to us through the form or using our contact details."
        />

        <section className="py-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-primary">Let's start a conversation.</h2>
                  <p className="text-slate-600 leading-relaxed">
                    Whether you're looking for a one-time consulting session or a series of facilitated roundtable discussions, we're ready to partner with you.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Email Us</h4>
                      <a href={`mailto:${siteConfig.email}`} className="text-sm text-slate-600 hover:text-accent transition-colors">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                  <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Mailing Address</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {siteConfig.address}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Optional Map Placeholder / Trust Signal */}
                <div className="aspect-[16/9] rounded-3xl bg-slate-100 border-2 border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden group">
                   <div className="text-center p-8 space-y-4">
                      <Globe size={48} className="text-slate-300 mx-auto group-hover:rotate-12 transition-transform duration-500" />
                      <p className="text-slate-400 font-medium">Virtual Global Services<br /><span className="text-xs uppercase tracking-widest">Cleveland, OH Headquartered</span></p>
                   </div>
                   <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Contact Form */}
              <div>
                {isSubmitted ? (
                  <div className="h-full p-12 rounded-3xl bg-white border border-slate-100 shadow-xl flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-primary">Message Received</h2>
                    <p className="text-slate-600 leading-relaxed max-w-sm">
                      Thank you for reaching out! A member of the Bleu Round Table team will respond to your inquiry shortly.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <div className="p-8 md:p-12 rounded-3xl bg-white border border-slate-100 shadow-2xl">
                    <h3 className="text-2xl font-bold text-primary mb-8">Send us a message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Your Name"
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary">Subject</label>
                        <input 
                          required
                          type="text" 
                          placeholder="How can we help?"
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary">Message</label>
                        <textarea 
                          required
                          rows={5}
                          placeholder="Tell us about your needs or questions..."
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        ></textarea>
                      </div>
                      <Button type="submit" size="lg" className="w-full group">
                        <span>Send Message</span>
                        <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </Button>

                      {/* SMS Compliance Checkbox */}
                      <div className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start space-x-4">
                        <input 
                          required
                          type="checkbox" 
                          id="sms-consent"
                          className="mt-1 w-5 h-5 rounded border-slate-300 text-accent focus:ring-accent accent-accent shrink-0 cursor-pointer"
                        />
                        <label htmlFor="sms-consent" className="text-[11px] md:text-xs text-slate-500 leading-relaxed cursor-pointer select-none">
                          I agree to receive SMS text messages from {siteConfig.name} regarding my inquiry. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out. Reply HELP for more information. See our <Link href="/privacy-policy" className="text-accent underline font-medium hover:text-accent/80">Privacy Policy</Link>.
                        </label>
                      </div>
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
