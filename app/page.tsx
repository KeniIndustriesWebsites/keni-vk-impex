import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Sparkles, MoveRight } from "lucide-react"

const collections = [
  {
    label: "Rugs",
    title: "Floor Coverings",
    description: "Chindi, jute braided, woven, and printed rugs in various sizes and patterns for every interior style.",
    metric: "5 distinct styles",
    tint: "from-primary/15 via-primary/5 to-transparent",
  },
  {
    label: "Cushions",
    title: "Comfort & Style",
    description: "Designer, macrame, printed, knitted, woven, and tufted cushions for enhanced comfort and décor.",
    metric: "Premium fabrics",
    tint: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    label: "Bathmats",
    title: "Bathroom Essentials",
    description: "Comprehensive range from 2pcs sets to luxury bathmats in microfiber, woven, and shaped designs.",
    metric: "11 categories",
    tint: "from-secondary/30 via-secondary/10 to-transparent",
  },
  {
    label: "Storage",
    title: "Organization Solutions",
    description: "Jute, macrame, and woven baskets plus designer poufs and stools for stylish storage needs.",
    metric: "Natural materials",
    tint: "from-foreground/10 via-foreground/5 to-transparent",
  },
]

const highlights = [
  {
    title: "Trade network",
    description: "Serving home décor retailers, interior designers, and boutique stores across North India.",
    value: "30+ partners",
  },
  {
    title: "Import sourcing",
    description: "Direct partnerships with textile manufacturers in India, China, and Southeast Asia for competitive pricing.",
    value: "Global reach",
  },
  {
    title: "Quality assurance",
    description: "Every shipment is inspected for fabric quality, colorfastness, and compliance with safety standards.",
    value: "6-point check",
  },
]

const processSteps = [
  {
    title: "Requirement mapping",
    description: "Share project briefs, material preferences, and budget parameters so we can source aligned options.",
    timeline: "1-2 days",
  },
  {
    title: "Sampling & quotes",
    description: "We provide product samples, technical specs, and competitive pricing with transparent import timelines.",
    timeline: "3-7 days",
  },
  {
    title: "Order & delivery",
    description: "Confirmed orders are tracked from factory to port, with QC inspections and coordinated inland logistics.",
    timeline: "4-8 weeks",
  },
]

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="space-y-4 pb-4">
        <section className="relative isolate overflow-hidden px-4 pt-4 sm:px-6 sm:pt-4 lg:px-8">
          <div className="absolute inset-0 -z-10 grid-pattern opacity-40" aria-hidden />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                <Sparkles size={14} /> Since 2021
              </span>
              <div className="space-y-2.5">
                <h1 className="text-4xl leading-tight text-balance sm:text-5xl lg:text-6xl">
                  Premium home textiles and accessories for modern living spaces.
                </h1>
                <p className="text-lg text-muted-foreground">
                  VK IMPEX specializes in trading and importing high-quality rugs, cushions, bathmats, throws, storage solutions, and home essentials with transparent sourcing, competitive pricing, and reliable logistics for retailers, designers, and home décor enthusiasts.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-[0_20px_80px_-40px_rgba(15,23,42,0.8)] transition hover:-translate-y-0.5"
                >
                  Browse collections
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="pill-link">
                  Talk to us
                </Link>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-border/60 pt-3 text-sm">
                {[{
                  label: "Product categories",
                  value: "35+",
                },
                {
                  label: "Cities served",
                  value: "18",
                },
                {
                  label: "Average dispatch",
                  value: "5-7 days",
                }].map((stat) => (
                  <div key={stat.label} className="min-w-[120px]">
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface space-y-3">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Featured collection</p>
                <h2 className="mt-3 text-2xl font-semibold">Natural Living Series</h2>
                <p className="text-sm text-muted-foreground">
                  Eco-friendly textiles in natural fibers with contemporary patterns designed for sustainable and stylish living.
                </p>
              </div>
              <div className="space-y-2.5">
                {highlights.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-border/70 bg-background/50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{item.title}</p>
                      <span className="text-sm font-semibold text-accent">{item.value}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="inline-flex items-center text-sm font-semibold text-foreground/70 transition hover:text-foreground">
                Discover our sourcing ethos
                <MoveRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Product range</p>
                <h2 className="text-3xl sm:text-4xl">Curated home textile collections across categories</h2>
                <p className="max-w-2xl text-muted-foreground">
                  Timeless design meets quality craftsmanship. Every textile product is sourced for comfort, durability, and aesthetic appeal to enhance modern living spaces.
                </p>
              </div>
              <Link href="/products" className="pill-link self-start">
                View full catalogue
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {collections.map((item) => (
                <article
                  key={item.title}
                  className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-8 shadow-[0_24px_80px_-60px_rgba(15,23,42,0.9)] transition hover:-translate-y-1"
                >
                  <div className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b ${item.tint} opacity-80 blur-3xl`} />
                  <div className="relative space-y-4">
                    <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{item.label}</span>
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                    <p className="text-sm font-semibold text-accent">{item.metric}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Ways we collaborate</p>
                <h2 className="text-3xl sm:text-4xl">A calm, three-step sourcing rhythm</h2>
                <p className="max-w-2xl text-muted-foreground">
                  From discovery workshops to dispatch logistics, our team keeps every milestone transparent so you can
                  plan launches without guesswork.
                </p>
              </div>
              <Link href="/contact" className="pill-link self-start">
                Share a brief
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {processSteps.map((step) => (
                <article key={step.title} className="flex flex-col justify-between rounded-3xl border border-border/60 bg-card/80 p-4">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{step.timeline}</p>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                  <div className="mt-4 h-px bg-border/60" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-border/70 bg-foreground text-background p-4 shadow-[0_30px_120px_-60px_rgba(15,23,42,0.85)]">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.4em] text-background/70">Trade partnerships</p>
                <h2 className="text-3xl sm:text-4xl">Looking for a reliable home textile supplier?</h2>
                <p className="text-background/80">
                  Share your product requirements or stocking plan and we'll provide sourcing options, samples, competitive quotes, and delivery timelines in one streamlined conversation.
                </p>
              </div>
              <div className="flex flex-col gap-3 text-foreground">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-background/80"
                >
                  Get in touch
                </Link>
                <a href="tel:+918930700457" className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-background/80 underline-offset-4 hover:underline">
                  +91 89307 00457
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
