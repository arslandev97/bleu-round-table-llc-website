"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-slate-50 opacity-50 blur-3xl transform translate-x-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/2 bg-accent/5 opacity-30 blur-3xl transform -translate-x-1/2" />

      <Container>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wide uppercase mb-6">
              Professional Virtual Solutions
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-primary tracking-tight leading-[1.1] mb-6">
              Professional Virtual Roundtable & <br className="hidden md:block" />
              Consulting Services
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              Bleu Round Table LLC provides structured virtual meetings, consulting sessions, collaborative discussions, and professional online engagements designed to help individuals, teams, and organizations connect, strategize, and grow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/booking">Book a Session</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/contact" className="group">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
