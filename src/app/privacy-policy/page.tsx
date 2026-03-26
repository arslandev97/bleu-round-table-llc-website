import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { siteConfig } from "@/data/siteConfig"

export default function PrivacyPolicyPage() {
  const lastUpdated = "March 26, 2026"

  return (
    <>
      <Navbar />
      <main className="flex-1 py-20">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-primary mb-4">Privacy Policy</h1>
            <p className="text-slate-500 mb-12">Last Updated: {lastUpdated}</p>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
                <p>
                  Bleu Round Table LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website {siteConfig.url} or use our virtual services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
                <p>
                  We may collect information that identifies, relates to, describes, or could reasonably be linked, directly or indirectly, with a particular consumer or device ("personal information"). This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Contact Data:</strong> Name, email address, phone number, and mailing address.</li>
                  <li><strong>Service Data:</strong> Information provided through our booking forms, including service preferences and session notes.</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, and usage data collected through cookies.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Use of Information</h2>
                <p>
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Provide and maintain our virtual services.</li>
                  <li>Process session requests and send confirmations.</li>
                  <li>Respond to inquiries and provide customer support.</li>
                  <li>Improve our website and service offerings.</li>
                  <li>Communicate with you about upcoming events or webinars.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. Data Protection</h2>
                <p>
                  We implement reasonable security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. Third-Party Services</h2>
                <p>
                  We may use third-party service providers (such as virtual meeting platforms) to facilitate our services. These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Contact Information</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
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
