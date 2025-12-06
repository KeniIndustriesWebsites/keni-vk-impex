import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const menswear = [
  {
    title: "Shirts",
    description: "Mercerised cotton, Oxford, and poplin shirts with relaxed tailoring and subtle texture play.",
    priceRange: "₹299 – ₹1999",
    image: "https://wearhousewolves.in/cdn/shop/files/rn-image_picker_lib_temp_fb55c4cf-29a9-446f-96a0-559dfbf179ce_400x.jpg?v=1749848847",
  },
  {
    title: "T-Shirts",
    description: "Single-jersey and pique knits with garment-dyed finishes and breathable neck tapes.",
    priceRange: "₹249 – ₹1299",
    image: "https://media.istockphoto.com/id/1198357914/photo/stack-of-colorful-t-shirt-isolated-on-white-background-file-contains-a-path-to-isolation.jpg?s=612x612&w=0&k=20&c=lFwPZiMkfli3u5OJAczcX30U86f1HxolTAmUl3S8X9o=",
  },
  {
    title: "Trousers & Bottom Wear",
    description: "Chinos, joggers, and denim-lite fabrics with stretch waistbands and reinforced seams.",
    priceRange: "₹499 – ₹2499",
    image: "https://media.istockphoto.com/id/1198357914/photo/stack-of-colorful-t-shirt-isolated-on-white-background-file-contains-a-path-to-isolation.jpg?s=612x612&w=0&k=20&c=lFwPZiMkfli3u5OJAczcX30U86f1HxolTAmUl3S8X9o=",
  },
  {
    title: "Ethnic Wear",
    description: "Kurta sets, Nehru jackets, and festive linens with tonal embroidery and clean finishes.",
    priceRange: "₹799 – ₹2999",
    image: "https://thumbs.dreamstime.com/b/multi-color-dress-sherwani-kurta-hanging-hangar-garment-shop-sale-multi-color-dress-sherwani-kurta-hanging-123372379.jpg",
  },
  {
    title: "Winter Wear",
    description: "Cotton fleece hoodies, quilted jackets, and wool blends calibrated for North Indian winters.",
    priceRange: "₹999 – ₹3499",
    image: "https://media.istockphoto.com/id/184863844/photo/coats-hanging-on-rack.jpg?s=612x612&w=0&k=20&c=MaRVLz4wXjS99Nsnhzu-P_wtc1mWBlp0fiA6g--86KU=",
  },
]

const womenswear = [
  {
    title: "Kurtis & Ethnic Wear",
    description: "Voile, muslin, and rayon kurti sets with artisanal prints and breathable linings.",
    priceRange: "₹399 – ₹2499",
    image: "https://content.jdmagicbox.com/v2/comp/mumbai/x4/022pxx22.xx22.130720124524.b5x4/catalogue/libaaz-and-lotus-flute-powai-mumbai-women-boutiques-4mded4mns4-250.jpg",
  },
  {
    title: "Tops & Western Wear",
    description: "Blouses, co-ord tops, and knit tees with modern proportions and minimal trims.",
    priceRange: "₹299 – ₹1999",
    image: "https://www.cheersagar.com/images/blog/16891503099855.jpg",
  },
  {
    title: "Bottom Wear",
    description: "Palazzos, denim, and leggings engineered for ease, drape, and coverage.",
    priceRange: "₹349 – ₹1999",
    image: "https://m.media-amazon.com/images/I/71vqzwUKRpL.jpg",
  },
  {
    title: "Sarees",
    description: "Seasonless sarees in viscose, chiffon, and cotton-silk with ready blouse options.",
    priceRange: "₹799 – ₹3999",
    image: "https://www.shutterstock.com/image-photo/colorful-sarees-hanging-market-shop-260nw-1361089565.jpg",
  },
  {
    title: "Winter Wear",
    description: "Cardigans, shrugs, and quilted jackets with lightweight insulation and soft linings.",
    priceRange: "₹899 – ₹3299",
    image: "https://media.istockphoto.com/id/626856214/photo/women-clothing-fall-winter-collection.jpg?s=612x612&w=0&k=20&c=I9gqM2C3sxR6e_NgelLInb_wt5R89IT6swiy0VFhhqw=",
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
    title: "Kurtis & sets",
    detail: "Voile, muslin, and rayon blends with artisanal prints, cotton linings, and ease-friendly cuts.",
    spec: "XS-5XL",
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
                { label: "Key lines", value: "Mens + Womens" },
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
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            <article className="rounded-[2.5rem] border border-border/70 bg-card/85 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Segment</p>
                  <h2 className="text-2xl font-semibold">Men&apos;s Wear</h2>
                </div>
                <span className="rounded-full border border-border/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  6 categories
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {menswear.map((category) => (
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
                  <h2 className="text-2xl font-semibold">Women&apos;s Wear</h2>
                </div>
                <span className="rounded-full border border-border/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  6 categories
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {womenswear.map((category) => (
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
                <li>- OEKO-TEX certified dyes plus enzyme washes on every menswear batch.</li>
                <li>- French seams, taped shoulders, and reinforced plackets for long-wear durability.</li>
                <li>- Women's kurtis pre-shrunk with breathable linings and covered snaps for modesty.</li>
                <li>- Each SKU ships with wash-care cards aligned to its fabric composition.</li>
              </ul>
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
