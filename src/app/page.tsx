import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Intro } from "@/components/sections/Intro"
import { ServicesOverview } from "@/components/sections/ServicesOverview"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { Testimonials } from "@/components/sections/Testimonials"
import { FAQ } from "@/components/sections/FAQ"
import { CTABanner } from "@/components/sections/CTABanner"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Intro />
        <ServicesOverview />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
