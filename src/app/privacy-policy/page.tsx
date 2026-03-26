import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { PageHeader } from "@/components/ui/PageHeader"
import { siteConfig } from "@/data/siteConfig"

export default function PrivacyPolicyPage() {
  const lastUpdated = "March 26, 2026"

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Privacy Policy"
          subtitle="Legal & Compliance"
          description={`Last Updated: ${lastUpdated}`}
        />
        <div className="py-20">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
                  <p>
                    Bleu Round Table LLC ("we," "us," or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and share information about you when you visit our website or use our virtual services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
                  <p>
                    We may collect personal information directly from you, such as your name, email address, phone number, and postal address when you fill out a contact form, request a session, or communicate with us.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
                  <p>
                    We use the information we collect to provide, maintain, and improve our services, communicate with you, process session requests, and comply with legal obligations.
                  </p>
                </section>

                {/* CRITICAL ZOOM COMPLIANCE SECTION */}
                <section className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  <h2 className="text-2xl font-bold text-primary mb-4 relative z-10">4. Information Sharing and Disclosure</h2>
                  <p className="mb-4 relative z-10">
                    We do not share your personal information with third parties, except as described in this policy (e.g., with service providers who help us operate our business, or when required by law).
                  </p>
                  <p className="font-bold text-primary relative z-10">
                    No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">5. Your Choices</h2>
                  <p>
                    You may opt out of receiving promotional communications from us by following the instructions in those communications or by contacting us directly. To opt out of SMS messages, please reply STOP to any message you receive from us.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">6. Contact Us</h2>
                  <p>
                    If you have any questions about this Privacy Policy, please contact us at:
                  </p>
                  <address className="mt-4 not-italic p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm">
                    <strong className="text-primary text-xl block mb-2">{siteConfig.name}</strong>
                    <p className="text-slate-600 mb-2">{siteConfig.address}</p>
                    <p className="text-slate-600 mb-2">Email: <a href={`mailto:${siteConfig.email}`} className="text-accent underline hover:text-accent/80 font-medium">{siteConfig.email}</a></p>
                    <p className="text-slate-600">Phone: {siteConfig.phone}</p>
                  </address>
                </section>
              </div>
            </div>
          </Container>
        </div>
      </main>
      <Footer />
    </>
  )
}
