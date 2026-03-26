import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { siteConfig } from "@/data/siteConfig"

export function CTABanner() {
  return (
    <section className="py-20">
      <Container>
        <div className="relative p-12 md:p-20 rounded-3xl bg-primary text-white text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to schedule your next professional session?
            </h2>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed">
              Don't leave your next strategic conversation to chance. Partner with Bleu Round Table LLC for structured, professional, and impactful virtual sessions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" variant="accent" asChild className="w-full sm:w-auto">
                <Link href="/booking">Book Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white text-white bg-transparent hover:bg-white hover:text-primary transition-colors">
                <a href={`mailto:${siteConfig.email}`}>Email Us</a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
