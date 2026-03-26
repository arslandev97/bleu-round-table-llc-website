import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Container } from "@/components/ui/Container"
import { PageHeader } from "@/components/ui/PageHeader"
import { siteConfig } from "@/data/siteConfig"

export default function TermsConditionsPage() {
  const lastUpdated = "March 26, 2026"

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Terms & Conditions"
          subtitle="Legal & Compliance"
          description={`Last Updated: ${lastUpdated}`}
        />
        <div className="py-20">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">1. Agreement to Terms</h2>
                  <p>
                    By accessing or using the website of Bleu Round Table LLC ("Site"), you agree to be bound by these Terms and Conditions. If you disagree with any part of the terms, you may not access the Site.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">2. Intellectual Property</h2>
                  <p>
                    The Site and its original content, features, and functionality are owned by Bleu Round Table LLC and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">3. Limitation of Liability</h2>
                  <p>
                    In no event shall Bleu Round Table LLC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                  </p>
                </section>

                {/* SMS TERMS FOR ZOOM COMPLIANCE */}
                <section className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  <h2 className="text-2xl font-bold text-primary mb-4 relative z-10">4. SMS/Text Messaging Terms</h2>
                  <div className="space-y-4 relative z-10 text-sm md:text-base">
                    <p>
                      By consenting to Bleu Round Table LLC's SMS/text messaging service, you agree to receive recurring SMS/text messages from and on behalf of Bleu Round Table LLC through your wireless provider to the mobile number you provided, even if your mobile number is registered on any state or federal Do Not Call list. Text messages may be sent using an automatic telephone dialing system or other technology. Service-related messages may include updates, alerts, and information (e.g., session confirmations, account alerts, etc.). Promotional messages may include promotions, specials, and other marketing offers.
                    </p>
                    <p>
                      You understand that you do not have to sign up for this program in order to request any services, and your consent is not a condition of any purchase with Bleu Round Table LLC. Your participation in this program is completely voluntary.
                    </p>
                    <p>
                      <strong className="text-primary uppercase tracking-wider text-xs block mb-1">Opt-Out:</strong> You can cancel the SMS service at any time. Just text "STOP" to the phone number from which you received the message. After you send the SMS message "STOP" to us, we will send you an SMS message to confirm that you have been unsubscribed. After this, you will no longer receive SMS messages from us. If you want to join again, just sign up as you did the first time and we will start sending SMS messages to you again.
                    </p>
                    <p>
                      <strong className="text-primary uppercase tracking-wider text-xs block mb-1">Help:</strong> If you are experiencing issues with the messaging program you can reply with the keyword HELP for more assistance, or you can get help directly at <a href={`mailto:${siteConfig.email}`} className="text-accent underline font-medium">{siteConfig.email}</a>.
                    </p>
                    <p>
                      <strong className="text-primary uppercase tracking-wider text-xs block mb-1">Carriers & Rates:</strong> Carriers are not liable for delayed or undelivered messages. Message and data rates may apply for any messages sent to you from us and to us from you. Message frequency varies.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">5. Governing Law</h2>
                  <p>
                    These Terms shall be governed and construed in accordance with the laws of Ohio, United States, without regard to its conflict of law provisions.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-primary mb-4">6. Contact Us</h2>
                  <p>
                    If you have any questions about these Terms, please contact us at:
                  </p>
                  <address className="mt-4 not-italic p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm">
                    <strong className="text-primary text-xl block mb-2">{siteConfig.name}</strong>
                    <p className="text-slate-600 mb-2">{siteConfig.address}</p>
                    <p className="text-slate-600">Email: <a href={`mailto:${siteConfig.email}`} className="text-accent underline hover:text-accent/80 font-medium">{siteConfig.email}</a></p>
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
