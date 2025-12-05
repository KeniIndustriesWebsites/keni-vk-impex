import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const differentiators = [
  {
    title: "Thoughtful sourcing",
    description: "We collaborate with certified mills for breathable cottons, modal blends, and chrome-free leather.",
  },
  {
    title: "Retail intelligence",
    description: "Data-led buys ensure tight SKU curation so partners carry only what moves in their city.",
  },
  {
    title: "Agile fulfillment",
    description: "Modular inventory and in-house finishing help us dispatch custom mixes within 72 hours.",
  },
]

const milestones = [
  { year: "2021", title: "Launch", detail: "Opened VK IMPEX with a 600 sq. ft. capsule studio in Kaithal." },
  { year: "2022", title: "Category expansion", detail: "Added hosiery, lounge sets, and a leather accessory line." },
  { year: "2024", title: "Regional network", detail: "Supplying 25+ multi-brand outlets across Haryana and Punjab." },
]

const studioPractices = [
  {
    title: "Capsule architecture",
    description: "We break down buys into hero, core, and accent SKUs so shelves stay intentional without overstocking.",
  },
  {
    title: "Material governance",
    description: "Every fabric roll is batch-coded, lab-tested, and tracked through finishing for full traceability.",
  },
  {
    title: "Visual merchandising",
    description: "Lookbooks include signage, rack plans, and styling notes to shorten in-store execution time.",
  },
  {
    title: "Post-launch care",
    description: "We run replenishment audits and returns analysis to refine the next drop with real data.",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="space-y-4 pb-4">
        <section className="px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-3">
            <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Our story</p>
            <h1 className="text-4xl leading-tight text-balance sm:text-5xl">
              VK IMPEX is a minimal retail house delivering grounded, quality-first garments and accessories since 2021.
            </h1>
            <p className="text-muted-foreground">
              We are rooted in Kaithal, Haryana, with a focus on ready-to-wear garments, hosiery, footwear, and leather
              goods tailored for boutique curators, departmental stores, and purposeful wardrobes.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3 rounded-[2.25rem] border border-border/70 bg-card/80 p-4 shadow-[0_40px_120px_-80px_rgba(15,23,42,1)]">
              <h2 className="text-3xl">Designing calm retail moments</h2>
              <p className="text-muted-foreground">
                Our in-house curation desk balances silhouettes, color stories, and price ladders so that every delivery
                feels intentional. From combed-cotton shirts to modular lounge sets, each product is tested for fit,
                hand-feel, and longevity before reaching shelves.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { label: "Product families", value: "20+" },
                  { label: "Partner stores", value: "25" },
                  { label: "Average dispatch", value: "72 hrs" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border/50 bg-background/60 p-4">
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface space-y-2.5 bg-foreground text-black">
              <p className="text-xs uppercase tracking-[0.4em] text-black/70">Ethos</p>
              <h3 className="text-2xl">Fair trade, transparent processes</h3>
              <p className="text-black/80">
                Every supplier undergoes compliance checks for labor practices, and we share wash-care + material
                breakdowns with retailers to maintain transparency at point of sale.
              </p>
              <div className="rounded-2xl border border-background/30 bg-background/10 p-4 text-sm text-black/80">
                House-1265, Near Govt High School, Dhand (9), Kaithal, Haryana | Pin 136020
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Studio rituals</p>
              <h2 className="text-3xl sm:text-4xl">Systems that keep every drop aligned</h2>
              <p className="max-w-3xl text-muted-foreground">
                Beyond sourcing, we obsess over the soft systems—documentation, rack plans, and replenishment cadences—that
                make it easy for partners to tell clear product stories.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {studioPractices.map((practice) => (
                <article key={practice.title} className="rounded-3xl border border-border/60 bg-card/80 p-4">
                  <h3 className="text-xl font-semibold">{practice.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{practice.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Why partner with us</p>
                <h2 className="text-3xl sm:text-4xl">Calibrated systems for design-forward retail</h2>
              </div>
              <p className="max-w-2xl text-muted-foreground">
                Our team obsesses over ratios—core classics vs. novelty, margin tiers, and pack sizes—to ensure every
                delivery holds meaning for the floor and the end wearer.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {differentiators.map((item) => (
                <article key={item.title} className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-[0_20px_80px_-70px_rgba(15,23,42,1)]">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2.25rem] border border-border/70 bg-background/80 p-4">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Milestones</p>
              <div className="space-y-3">
                {milestones.map((milestone) => (
                  <div key={milestone.year} className="flex flex-col gap-2.5 rounded-2xl border border-border/60 p-4 sm:flex-row sm:items-center sm:gap-2.5">
                    <div className="text-2xl font-semibold text-foreground/80 sm:w-32">{milestone.year}</div>
                    <div>
                      <p className="text-lg font-semibold">{milestone.title}</p>
                      <p className="text-sm text-muted-foreground">{milestone.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-foreground text-background p-4 text-center">
            <h2 className="text-3xl">We build quiet confidence pieces</h2>
            <p className="mt-2.5 text-background/80">
              Share your merchandising goals and we will map capsule ideas, MOQ-friendly runs, and delivery timelines.
            </p>
            <a
              href="tel:+918930700457"
              className="mt-2.5 inline-flex items-center justify-center rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground"
            >
              Call +91 89307 00457
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
