"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What services do you offer?",
    answer: "Bleu Round Table LLC offers professional virtual consulting, strategy sessions, roundtable discussions, coaching, and collaborative online business conversations.",
  },
  {
    question: "How do virtual sessions work?",
    answer: "Once you book a session and receive confirmation, we'll send you a meeting link. Our sessions are structured and facilitated using premium virtual collaboration tools to ensure productivity.",
  },
  {
    question: "How can I request a session?",
    answer: "You can request a session via our Booking page. Simply fill out the form with your details and preferred timing, and our team will get back to you promptly.",
  },
  {
    question: "Do you host webinars or group discussions?",
    answer: "Yes, we host both public and private webinars and roundtable discussions. Check our Events page for upcoming public sessions or contact us to arrange a private group session.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Support & Information"
          description="Find answers to common questions about our virtual services and engagement process."
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-bold text-primary">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-slate-400 transition-transform duration-300",
                    openIndex === index ? "rotate-180" : ""
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
