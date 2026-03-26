"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"
import { ArrowRight, Globe, ShieldCheck, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-primary text-white">
      {/* Premium Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-accent/10 opacity-60 rounded-full blur-[120px] transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-white/[0.02] opacity-40 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.02]" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <Container>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 shadow-sm mb-8">
              <span className="flex h-2 w-2 rounded-full bg-accent mr-3 animate-pulse" />
              <span className="text-accent text-xs font-bold tracking-[0.15em] uppercase">
                Premium Virtual Professional Services
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-8 lg:px-4">
              Professional Virtual Consulting & <br className="hidden lg:block" />
              Roundtable Services
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 max-w-3xl mx-auto">
              Bleu Round Table LLC facilitates high-impact virtual engagements for modern businesses. 
              From facilitated roundtable discussions to executive consulting, we provide the structure 
              and professional environment your strategic conversations deserve.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button size="lg" asChild className="w-full sm:w-auto h-14 px-10 rounded-xl shadow-xl hover:shadow-2xl transition-all">
                <Link href="/booking" className="flex items-center justify-center">
                   Request a Session
                   <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-14 px-10 rounded-xl border-white/20 text-white bg-transparent hover:bg-white hover:text-primary transition-all">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>

            {/* Trust Signals / Features */}
            <div className="mt-20 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
                <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                        <Globe size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-1">U.S. Headquartered</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">Serving professional global markets with central U.S. standards.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                        <ShieldCheck size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Premium Quality</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">Strategic conversations backed by proven professional frameworks.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                        <Zap size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Efficient Setup</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">Streamlined session booking with dedicated professional support.</p>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
