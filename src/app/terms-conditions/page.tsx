import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { siteConfig } from "@/data/siteConfig"

export default function TermsConditionsPage() {
  const lastUpdated = "March 26, 2026"

  return (
    <>
      <Navbar />
      <main className="flex-1 py-20">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-primary mb-4">Terms & Conditions</h1>
            <p className="text-slate-500 mb-12">Last Updated: {lastUpdated}</p>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">1. Agreement to Terms</h2>
                <p>
                  By accessing the website at {siteConfig.url}, you agree to be bound by these terms and conditions, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Website Use</h2>
                <p>
                  The content on this website is for your general information and use only. It is subject to change without notice. Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Intellectual Property</h2>
                <p>
                  This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance, and graphics. Reproduction is prohibited other than in accordance with the copyright notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. Limitation of Liability</h2>
                <p>
                  In no event shall Bleu Round Table LLC or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. Service Inquiries</h2>
                <p>
                  Submitting a session request through our booking form does not constitute a binding contract. A contract is only formed once a request is explicitly confirmed by our team and session details are finalized.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Changes to Terms</h2>
                <p>
                  Bleu Round Table LLC may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms and conditions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">7. Contact Information</h2>
                <p>
                  For any questions regarding these Terms & Conditions, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-primary">{siteConfig.name}</p>
                  <p>{siteConfig.address}</p>
                  <p>Email: <a href={`mailto:${siteConfig.email}`} className="text-accent underline">{siteConfig.email}</a></p>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
