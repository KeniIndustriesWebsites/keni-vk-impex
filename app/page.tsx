import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Sparkles, MoveRight } from "lucide-react"

const collections = [
  {
    label: "Menswear",
    title: "Tailored Shirts",
    description: "Structured cotton-poplin shirts, polos, and layering pieces built for everyday dressing.",
    metric: "36+ SKUs in rotation",
    tint: "from-primary/15 via-primary/5 to-transparent",
  },
  {
    label: "Womenswear",
    title: "Elevated Kurtis",
    description: "Airy silhouettes, artisanal motifs, and seasonless palettes for modern wardrobes.",
    metric: "New drops monthly",
    tint: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    label: "Essentials",
    title: "Hosiery & Innerwear",
    description: "Soft-touch hosiery, leggings, and loungewear engineered for movement and durability.",
    metric: "Combed cotton + modal blends",
    tint: "from-secondary/30 via-secondary/10 to-transparent",
  },
  {
    label: "Accessories",
    title: "Leather & Footwear",
    description: "Hand-finished wallets, belts, and footwear with long-wear comfort technologies.",
    metric: "8+ accessory categories",
    tint: "from-foreground/10 via-foreground/5 to-transparent",
  },
]

const highlights = [
  {
    title: "Retail partnerships",
    description: "Supplying multi-brand boutiques and regional retail leaders across Haryana.",
    value: "25+ stores",
  },
  {
    title: "Made-to-order",
    description: "Responsive sourcing program for capsules, uniforms, and seasonal edits.",
    value: "2-week lead",
  },
  {
    title: "Quality benchmark",
    description: "Each batch is lab-tested for color fastness, stitch strength, and finish.",
    value: "8-step QA",
  },
]

const processSteps = [
  {
    title: "Brief & moodboard",
    description: "Share your retail goals, price ladders, and target silhouettes for a calibrated starting point.",
    timeline: "1-2 days",
  },
  {
    title: "Sampling & fit",
    description: "We assemble fabric swatches, lab dips, and fit blocks so you can validate tactility and drape.",
    timeline: "3-5 days",
  },
  {
    title: "Production & dispatch",
    description: "Batch production kicks off with QA checkpoints before dispatching via preferred logistics partners.",
    timeline: "7-14 days",
  },
]

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="space-y-4 pb-4">
        <section className="relative isolate overflow-hidden px-4 pt-4 sm:px-6 sm:pt-4 lg:px-8">
          <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden />
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                <Sparkles size={14} /> Since 2021
              </span>
              <div className="space-y-2.5">
                <h1 className="text-4xl leading-tight text-balance sm:text-5xl lg:text-6xl">
                  Modern retail collections rooted in craftsmanship, fit, and daily utility.
                </h1>
                <p className="text-lg text-muted-foreground">
                  VK IMPEX curates ready-to-wear garments, hosiery, footwear, and leather accessories with a minimal
                  aesthetic, responsible sourcing, and agile fulfillment for both boutique and bulk buyers.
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
                  label: "Product families",
                  value: "20+",
                },
                {
                  label: "Cities served",
                  value: "12",
                },
                {
                  label: "Average dispatch",
                  value: "72 hrs",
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
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Capsule spotlight</p>
                <h2 className="mt-3 text-2xl font-semibold">Essential drop 04</h2>
                <p className="text-sm text-muted-foreground">
                  Breathable textures, grounded neutrals, and modular fits engineered for tropical climates.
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
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Assortment</p>
                <h2 className="text-3xl sm:text-4xl">Curated collections across categories</h2>
                <p className="max-w-2xl text-muted-foreground">
                  Minimal silhouettes meet premium fabrics. Every SKU is mapped to demand patterns, climate, and price
                  sensitivity to keep shelves sharp and lean.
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
                <p className="text-sm uppercase tracking-[0.4em] text-background/70">Partnership model</p>
                <h2 className="text-3xl sm:text-4xl">Need a calm, design-forward retail partner?</h2>
                <p className="text-background/80">
                  Share your buy plan or upcoming capsule and we will map MOQ-friendly options, sampling, and logistics
                  in one agile sprint.
                </p>
              </div>
              <div className="flex flex-col gap-3 text-foreground">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-background/80"
                >
                  Contact the studio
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
