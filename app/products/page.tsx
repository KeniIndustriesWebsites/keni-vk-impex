import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const furniture = [
  {
    title: "Living Room",
    description: "Sofas, sectionals, coffee tables, and media units in contemporary and classic designs.",
    priceRange: "₹12,000 – ₹80,000",
    image: "https://belleze.com/cdn/shop/articles/Oval_TV_stand_and_coffee_table_5001171a-938e-4feb-8c64-d7b59b285667.jpg?v=1748420230&width=2048",
  },
  {
    title: "Dining",
    description: "Dining tables, chairs, benches, and sideboards crafted in solid wood, metal, and engineered materials.",
    priceRange: "₹15,000 – ₹1,20,000",
    image: "https://m.media-amazon.com/images/I/81ZNsg6LjqL._AC_UF894%2C1000_QL80_.jpg",
  },
  {
    title: "Bedroom",
    description: "Beds, wardrobes, nightstands, and dressers with storage-optimized and minimalist options.",
    priceRange: "₹18,000 – ₹1,50,000",
    image: "https://image.made-in-china.com/2f0j00KLnktmBMMSzD/All-in-One-Custom-Modern-Bedroom-Furniture-Nightstand-Wardrobe-Bedroom-Bed.jpg",
  },
  {
    title: "Storage & Shelving",
    description: "Bookcases, cabinets, and modular shelving for residential and commercial applications.",
    priceRange: "₹8,000 – ₹60,000",
    image: "https://m.media-amazon.com/images/I/9128ChMXHKL.jpg",
  },
  {
    title: "Outdoor",
    description: "Weather-resistant seating, tables, and planters for gardens, terraces, and hospitality.",
    priceRange: "₹10,000 – ₹75,000",
    image: "https://m.media-amazon.com/images/I/81CcplspI5L.jpg",
  },
]

const lightingDecor = [
  {
    title: "Chandeliers & Pendants",
    description: "Statement lighting in crystal, brass, and modern geometric forms for high-ceiling spaces.",
    priceRange: "₹6,000 – ₹55,000",
    image: "https://m.media-amazon.com/images/I/71bdVCJLERL._AC_UF894%2C1000_QL80_.jpg",
  },
  {
    title: "Wall & Floor Lamps",
    description: "Ambient and task lighting with adjustable arms, dimmable LEDs, and energy-efficient fixtures.",
    priceRange: "₹2,500 – ₹18,000",
    image: "https://m.media-amazon.com/images/I/71TbP-%2BOTpL.jpg",
  },
  {
    title: "Curtains & Blinds",
    description: "Blackout, sheer, and textured fabrics with motorized and manual track systems.",
    priceRange: "₹4,000 – ₹35,000",
    image: "https://www.blindstogo.com/mm-images/serenity20-greenwich-livingroom-1200-x23ixho9.jpg",
  },
  {
    title: "Rugs & Carpets",
    description: "Handwoven and machine-made rugs in natural fibers, viscose, and performance materials.",
    priceRange: "₹5,000 – ₹45,000",
    image: "https://www.rugskart.com/cdn/shop/collections/carpets-rugs-500x500.png?v=1656852802",
  },
  {
    title: "Art & Mirrors",
    description: "Framed prints, canvas art, and decorative mirrors in contemporary and traditional styles.",
    priceRange: "₹3,000 – ₹25,000",
    image: "https://images.thdstatic.com/productImages/1e3a0285-57f3-4e9e-8532-1f584404110d/svn/wall-mirrors-xz-w1445p171992-64_1000.jpg",
  },
]

const services = [
  {
    title: "Project orders",
    description: "Volume pricing for hospitality, residential complexes, and commercial fit-outs with phased delivery.",
  },
  {
    title: "Custom sourcing",
    description: "Specification-driven procurement for unique design briefs with factory-direct access and 6-8 week lead times.",
  },
]

const materialStories = [
  {
    title: "Wood & engineered",
    detail: "Solid teak, sheesham, and MDF with certified finishes for durability, aesthetic appeal, and low VOC emissions.",
    spec: "FSC-rated",
  },
  {
    title: "Fabric & soft goods",
    detail: "Performance linens, velvets, and outdoor-grade textiles with stain resistance and colorfastness ratings.",
    spec: "Martindale 30k+",
  },
]

const fulfillmentPillars = [
  {
    label: "Import tracking",
    description: "Real-time updates from factory dispatch to port clearance and inland delivery milestones.",
  },
  {
    label: "QC inspections",
    description: "Pre-shipment factory audits plus photo documentation of finish, structure, and packaging integrity.",
  },
  {
    label: "Installation support",
    description: "Assembly guides, warranty documentation, and local service contacts for post-delivery needs.",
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
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Product portfolio</p>
              <h1 className="text-4xl leading-tight sm:text-5xl">
                Comprehensive interior solutions for residential, commercial, and hospitality projects.
              </h1>
              <p className="text-muted-foreground">
                Browse our core product categories below and connect with us for project-specific sourcing, competitive pricing, and tailored logistics support.
              </p>
            </div>
            <div className="flex gap-3">
              {[
                { label: "Core categories", value: "Furniture + Lighting" },
                { label: "Import cycle", value: "4-8 weeks" },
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
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            <article className="rounded-[2.5rem] border border-border/70 bg-card/85 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Segment</p>
                  <h2 className="text-2xl font-semibold">Furniture</h2>
                </div>
                <span className="rounded-full border border-border/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  5 categories
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {furniture.map((category) => (
                  <div key={category.title} className="rounded-2xl border border-border/50 bg-background/70 p-4">
                    <div className="relative mb-3 h-100 overflow-hidden rounded-2xl border border-border/40 bg-card/60">
                      {category.image?.trim() ? (
                        <Image
                          src={category.image}
                          alt={`${category.title} showcase`}
                          fill
                          sizes="(min-width: 1024px) 240px, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.4em] text-muted-foreground">
                          Add image
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{category.title}</h3>
                      <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{category.priceRange}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                    <Link href="/contact" className="mt-3 inline-flex text-sm font-medium text-accent underline-offset-4 hover:underline">
                      Enquire
                    </Link>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[2.5rem] border border-border/70 bg-card/85 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Segment</p>
                  <h2 className="text-2xl font-semibold">Lighting & Décor</h2>
                </div>
                <span className="rounded-full border border-border/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  5 categories
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {lightingDecor.map((category) => (
                  <div key={category.title} className="rounded-2xl border border-border/50 bg-background/70 p-4">
                    <div className="relative mb-3 h-100 overflow-hidden rounded-2xl border border-border/40 bg-card/60">
                      {category.image?.trim() ? (
                        <Image
                          src={category.image}
                          alt={`${category.title} showcase`}
                          fill
                          sizes="(min-width: 1024px) 240px, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.4em] text-muted-foreground">
                          Add image
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{category.title}</h3>
                      <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{category.priceRange}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                    <Link href="/contact" className="mt-3 inline-flex text-sm font-medium text-accent underline-offset-4 hover:underline">
                      Enquire
                    </Link>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2.25rem] border border-border/70 bg-foreground text-background p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-background/70">Engagement models</p>
              <h2 className="mt-3 text-3xl">Flexible programs for projects of all scales</h2>
              <p className="mt-3 text-background/80">
                Whether you're furnishing a boutique hotel, residential tower, or retail showroom, we tailor sourcing strategies, pricing, and delivery schedules to your budget and timeline.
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
                Request quote
              </Link>
            </div>
            <div className="rounded-[2.25rem] border border-border/70 bg-card/80 p-4">
              <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Quality standards</p>
              <h3 className="mt-3 text-2xl">Certifications and assurance</h3>
              <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
                <li>- FSC-certified wood and low-VOC finishes on furniture and cabinetry.</li>
                <li>- Structural load testing and joinery inspections for dining and seating categories.</li>
                <li>- LED-rated lighting with energy-efficiency labels and 3-year replacement warranties.</li>
                <li>- Fabric fire-retardancy ratings (BS5852) and stain-resistance treatment documentation.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-background/90 p-4 text-center">
            <h2 className="text-3xl sm:text-4xl">Ready to source for your next project?</h2>
            <p className="mt-3 text-muted-foreground">
              Share project specifications, budgets, and timelines. We'll provide tailored product options, competitive quotes, and realistic delivery schedules within 48 hours.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
            >
              Submit inquiry
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
