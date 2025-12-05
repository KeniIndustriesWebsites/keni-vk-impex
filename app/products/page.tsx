import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const products = [
  {
    id: 1,
    title: "Men's readymade shirts",
    description: "Mercerised cotton, relaxed tailoring, and modular sets for workdays.",
    priceRange: "₹299 – ₹1999",
    label: "Menswear",
  },
  {
    id: 2,
    title: "Women's kurtis",
    description: "Seasonless kurtis with artisanal motifs and breathable linings.",
    priceRange: "₹399 – ₹2499",
    label: "Womenswear",
  },
  {
    id: 3,
    title: "Hosiery + innerwear",
    description: "Combed cotton socks, leggings, and loungewear engineered for stretch.",
    priceRange: "₹149 – ₹799",
    label: "Essentials",
  },
  {
    id: 4,
    title: "Leather wallets",
    description: "Chrome-free leather wallets and belts with clean hardware.",
    priceRange: "₹499 – ₹2999",
    label: "Accessories",
  },
  {
    id: 5,
    title: "Casual footwear",
    description: "Cushioned footbeds and minimalist uppers for everyday wear.",
    priceRange: "₹699 – ₹3499",
    label: "Footwear",
  },
  {
    id: 6,
    title: "Clothing accessories",
    description: "Capsules of ties, scarves, gloves, and caps for final styling.",
    priceRange: "₹99 – ₹999",
    label: "Details",
  },
]

const services = [
  {
    title: "Bulk + wholesale",
    description: "MOQ-friendly plans with staggered deliveries, custom labeling, and merchandising guidance.",
  },
  {
    title: "Made-to-order",
    description: "Short-run capsules for uniforms, launches, or exclusive edits with a 2-week lead time.",
  },
]

const materialStories = [
  {
    title: "Cotton shirting",
    detail: "Giza, Pima, and combed cotton bases with enzyme washes for a soft yet structured fall.",
    spec: "160-220 GSM",
  },
  {
    title: "Modal hosiery",
    detail: "Modal + spandex blends, moisture-wicking finishes, and anti-pill treatments for long wear.",
    spec: "4-way stretch",
  },
  {
    title: "Leather craft",
    detail: "Vegetable-tanned, chrome-free hides with RFID-safe lining options for wallets and belts.",
    spec: "Lab-tested",
  },
]

const fulfillmentPillars = [
  {
    label: "Shared dashboards",
    description: "Live status boards covering sampling, stitching, finishing, and dispatch windows.",
  },
  {
    label: "QC documentation",
    description: "Photo-led QC packs plus wash-care cards keep store teams informed on every batch.",
  },
  {
    label: "Aftercare",
    description: "Post-drop replenishment alerts and sell-through recaps to plan tighter repeats.",
  },
]

export default function ProductsPage() {
  return (
    <>
      <Navigation />
      <main className="space-y-4 pb-4">
        <section className="px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Assortment</p>
              <h1 className="text-4xl leading-tight sm:text-5xl">
                Streamlined product stories for modern wardrobes and multi-brand retailers.
              </h1>
              <p className="text-muted-foreground">
                Browse our core product lines below and connect with us for tailored packs, bulk pricing, or exclusive
                edits aligned with your audience.
              </p>
            </div>
            <div className="flex gap-3">
              {[
                { label: "Categories", value: "20+" },
                { label: "Drop cadence", value: "Monthly" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-border/60 px-6 py-5 text-center">
                  <p className="text-2xl font-semibold">{item.value}</p>
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.id}
                className="relative flex flex-col gap-2.5 rounded-3xl border border-border/60 bg-card/85 p-4 shadow-[0_30px_90px_-70px_rgba(15,23,42,1)]"
              >
                <div className="relative h-48 overflow-hidden rounded-2xl bg-linear-to-br from-primary/10 via-transparent to-transparent">
                  <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden />
                  <span className="absolute left-4 top-4 inline-flex rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    {product.label}
                  </span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold">{product.title}</h2>
                  <p className="text-muted-foreground">{product.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-accent">{product.priceRange}</span>
                    <Link href="/contact" className="pill-link">
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2.25rem] border border-border/70 bg-foreground text-background p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-background/70">Ways to partner</p>
              <h2 className="mt-3 text-3xl">Flexible programs that respect your shelf space</h2>
              <p className="mt-3 text-background/80">
                We operate with MOQ-light options, mix-and-match cartons, and replenishment alerts so your inventory
                stays intentional.
              </p>
              <div className="mt-3 space-y-3">
                {services.map((service) => (
                  <div key={service.title} className="rounded-2xl border border-background/20 bg-background/10 p-5">
                    <p className="text-base font-semibold">{service.title}</p>
                    <p className="text-sm text-background/80">{service.description}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground"
              >
                Plan a buy
              </Link>
            </div>
            <div className="rounded-[2.25rem] border border-border/70 bg-card/80 p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Specs & care</p>
              <h3 className="mt-3 text-2xl">Quality markers you can trust</h3>
              <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
                <li>- OEKO-TEX certified dyes and yarns in our hosiery and shirt lines.</li>
                <li>- Double-stitch reinforcement on stress seams across garments.</li>
                <li>- Moisture-wicking footbeds + rubberised soles for footwear staples.</li>
                <li>- Leather goods finished with edge painting + RFID-safe pockets.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Material notes</p>
                <h2 className="text-3xl sm:text-4xl">Fabric science meets fulfillment discipline</h2>
                <p className="max-w-3xl text-muted-foreground">
                  Each category is built on documented specs, finish recipes, and QA loops so you can merchandise with
                  confidence.
                </p>
              </div>
              <Link href="/about" className="pill-link self-start">
                Explore our process
              </Link>
            </div>
            <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2.25rem] border border-border/70 bg-card/85 p-4">
                <div className="space-y-3">
                  {materialStories.map((story) => (
                    <div key={story.title} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-muted-foreground">
                        <span>{story.title}</span>
                        <span>{story.spec}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{story.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[2.25rem] border border-border/70 bg-background/90 p-4">
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Fulfillment pillars</p>
                <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
                  {fulfillmentPillars.map((pillar) => (
                    <li key={pillar.label} className="rounded-2xl border border-border/50 bg-card/70 p-4">
                      <p className="text-base font-semibold text-foreground">{pillar.label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{pillar.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-background/90 p-4 text-center">
            <h2 className="text-3xl sm:text-4xl">Ready to align on your next collection?</h2>
            <p className="mt-3 text-muted-foreground">
              Share your requirements, preferred fabrics, or target price bands. We will revert with curated packs and
              timelines within one working day.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
            >
              Start a brief
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
