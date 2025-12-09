import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const differentiators = [
  {
    title: "Global sourcing network",
    description: "Direct partnerships with verified manufacturers across Italy, China, Vietnam, and India ensure quality and competitive pricing.",
  },
  {
    title: "Project-focused approach",
    description: "We align product selection with project timelines, budgets, and design briefs for seamless execution.",
  },
  {
    title: "End-to-end logistics",
    description: "From factory QC to customs clearance and inland delivery, we coordinate every touchpoint for on-time fulfillment.",
  },
]

const milestones = [
  { year: "2021", title: "Launch", detail: "Established VK IMPEX as a specialty importer of interior furnishings in Kaithal." },
  { year: "2022", title: "Portfolio expansion", detail: "Added lighting, textiles, and decorative accessories to complement furniture lines." },
  { year: "2024", title: "Pan-India network", detail: "Now serving 30+ design firms, retailers, and hospitality projects across North and Central India." },
]

const studioPractices = [
  {
    title: "Vendor due diligence",
    description: "All suppliers undergo compliance audits for production capacity, quality systems, and ethical labor practices.",
  },
  {
    title: "Material traceability",
    description: "Wood, metal, fabric, and composite materials are tracked with certifications for sustainability and safety.",
  },
  {
    title: "Project documentation",
    description: "Technical drawings, installation guides, and warranty terms are bundled with every order for client clarity.",
  },
  {
    title: "Post-delivery support",
    description: "We provide replacement parts, repair guidance, and reorder coordination to ensure long-term satisfaction.",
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
              VK IMPEX is a trusted trading house specializing in premium interior and décor products since 2021.
            </h1>
            <p className="text-muted-foreground">
              Based in Kaithal, Haryana, we import and distribute furniture, lighting, textiles, and decorative accents for residential, commercial, and hospitality projects across India.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3 rounded-[2.25rem] border border-border/70 bg-card/80 p-4 shadow-[0_40px_120px_-80px_rgba(15,23,42,1)]">
              <h2 className="text-3xl">Curating thoughtful interior spaces</h2>
              <p className="text-muted-foreground">
                Our sourcing team evaluates manufacturers for design integrity, material quality, and production ethics. From sculptural lighting to handcrafted furniture, each product is selected for durability, aesthetic coherence, and competitive value before reaching our partners.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { label: "Product lines", value: "15+" },
                  { label: "Trade partners", value: "30" },
                  { label: "Lead time", value: "5-7 days" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border/50 bg-background/60 p-4">
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* need black text here */}
            <div className="card-surface space-y-2.5 bg-foreground text-black">
              <p className="text-xs uppercase tracking-[0.4em] text-black/70">Values</p>
              <h3 className="text-2xl">Transparency & reliability</h3>
              <p className="text-black/80">
                Every supplier undergoes third-party audits for compliance, and we share full material specs, lead times, and warranty terms with clients to ensure informed purchasing decisions.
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
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Operational excellence</p>
              <h2 className="text-3xl sm:text-4xl">Systems that ensure quality and punctuality</h2>
              <p className="max-w-3xl text-muted-foreground">
                Beyond procurement, we maintain rigorous documentation, inspection protocols, and delivery coordination to keep every project on track and within budget.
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
                <h2 className="text-3xl sm:text-4xl">Proven systems for design-driven projects</h2>
              </div>
              <p className="max-w-2xl text-muted-foreground">
                Our team balances aesthetics with budget realities, timelines, and scale—ensuring every order delivers value without compromise on quality or design intent.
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
            <h2 className="text-3xl">We source with intent and integrity</h2>
            <p className="mt-2.5 text-background/80">
              Share your project brief or product requirements and we'll map sourcing options, competitive pricing, and realistic delivery timelines.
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
