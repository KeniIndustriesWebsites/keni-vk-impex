import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 89307 00457",
    href: "tel:+918930700457",
    helper: "Quickest response for project quotes and sourcing queries",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info.vkimpex@yahoo.com",
    href: "mailto:info.vkimpex@yahoo.com",
    helper: "Share specifications, budget sheets, or technical documents",
  },
]

const faqs = [
  {
    question: "What information should I include in an enquiry?",
    answer: "Share project scope, product categories, approximate quantities, budget range, and delivery timelines for a faster quote.",
  },
  {
    question: "Do you handle custom product specifications?",
    answer: "Yes. We can source modified dimensions, custom finishes, and bespoke designs aligned to your project requirements.",
  },
  {
    question: "How soon can I expect a response?",
    answer: "We acknowledge every request within one business day and share product options, pricing, and lead times within 48 hours.",
  },
]

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="space-y-4 pb-4">
        <section className="px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Contact</p>
            <h1 className="text-4xl sm:text-5xl">
              Tell us about your next hospitality fit-out, residential project, or custom sourcing requirement.
            </h1>
            <p className="text-muted-foreground">
              We respond within one business day with product recommendations, competitive pricing, and realistic delivery schedules.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3 rounded-[2.25rem] border border-border/70 bg-card/80 p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Direct lines</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {contactCards.map((card) => (
                  <div key={card.title} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                    <card.icon size={20} className="text-accent" />
                    <p className="mt-2.5 text-xs uppercase tracking-[0.4em] text-muted-foreground">{card.title}</p>
                    <a href={card.href} className="mt-2 block text-lg font-semibold text-foreground">
                      {card.value}
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">{card.helper}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-border/60 p-4">
                <div className="flex flex-wrap gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Studio</p>
                    <p className="text-lg font-semibold">House-1265</p>
                    <p className="text-sm text-muted-foreground">
                      Near Govt High School, Dhand (9), Kaithal, Haryana 136020
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Hours</p>
                    <p className="text-sm text-muted-foreground">Available through the week for inquiries and scheduled visits.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2.25rem] border border-border/70 bg-foreground text-background p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-background/70">Visit us</p>
              <h2 className="mt-3 text-2xl">Plan a sourcing consultation</h2>
              <p className="mt-3 text-background/80">
                Book an appointment to review product samples, discuss material specifications, and understand our import workflows.
              </p>
              <div className="mt-3 rounded-2xl bg-background/10 p-4">
                <div className="flex items-center gap-3 text-sm text-background">
                  <MapPin size={18} />
                  Kaithal, Haryana | Pin 136020
                </div>
                <div className="mt-3 flex items-center gap-3 text-sm text-background/80">
                  <Clock size={18} />
                  Monday - Saturday | 10am to 7pm (with prior confirmation)
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="space-y-2 text-center">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">FAQ</p>
              <h2 className="text-3xl">Quick answers before you call</h2>
              <p className="text-muted-foreground">These are the questions we hear most often from project teams and procurement managers.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {faqs.map((faq) => (
                <article key={faq.question} className="rounded-3xl border border-border/60 bg-card/80 p-4 text-left">
                  <h3 className="text-base font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-background/80 p-4 text-center">
            <h2 className="text-3xl">Need help planning a bulk import?</h2>
            <p className="mt-3 text-muted-foreground">
              Send us your product categories, quantities, specifications, and timelines. We'll curate options, share detailed quotes, and coordinate logistics in one streamlined thread.
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href="tel:+918930700457" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
                Call now
              </a>
              <a href="mailto:info.vkimpex@yahoo.com" className="pill-link">
                Send email
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
