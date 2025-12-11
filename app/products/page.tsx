import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AccordionSection } from "@/components/accordion"

const rugs = [
  {
    title: "Chindi Rug",
    description: "Eco-friendly rugs made from recycled cotton strips, perfect for casual and bohemian interiors.",
    priceRange: "₹800 – ₹3,500",
    image: "https://m.media-amazon.com/images/I/81-Vq7TfpmL.jpg",
  },
  {
    title: "Jute Braided Rug",
    description: "Natural jute fiber rugs with intricate braided patterns, ideal for rustic and coastal themes.",
    priceRange: "₹1,200 – ₹5,000",
    image: "https://images-cdn.ubuy.co.in/6454a16d15241f3e39656c89-gautam-rugs-bordered-natural-jute.jpg",
  },
  {
    title: "Woven Rug",
    description: "Handwoven rugs in cotton and wool blends with geometric and traditional patterns.",
    priceRange: "₹2,000 – ₹8,000",
    image: "https://www.obeetee.in/cdn/shop/collections/Handwoven-min.jpg?v=1649238482&width=2048",
  },
  {
    title: "Jute Woven Rug",
    description: "Durable jute rugs with tight weave construction, suitable for high-traffic areas.",
    priceRange: "₹1,500 – ₹6,000",
    image: "https://fabnatura.com/cdn/shop/products/4_44c75507-ada1-4e92-b90f-474a251371cb.jpg?v=1667364062&width=1445",
  },
  {
    title: "Printed Rug",
    description: "Machine-printed rugs with vibrant colors and contemporary designs for modern spaces.",
    priceRange: "₹1,000 – ₹4,500",
    image: "https://m.media-amazon.com/images/I/81KAsBekbhL.jpg",
  },
]

const cushions = [
  {
    title: "Designer Cushions",
    description: "Premium cushions with exclusive patterns and luxury fabrics for sophisticated interiors.",
    priceRange: "₹800 – ₹2,500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9sgO6OodX8uj_spjv_2LoCE7L801ms1kT4g&s",
  },
  {
    title: "Macrame Cushions",
    description: "Handcrafted macrame cushions with intricate knotwork designs for bohemian decor.",
    priceRange: "₹600 – ₹2,000",
    image: "https://homedecorzstore.com/wp-content/plugins/phastpress/phast.php/c2VydmljZT1pbWFnZXMmc3JjPWh0dHBzJTNBJTJGJTJGaG9tZWRlY29yenN0b3JlLmNvbSUyRndwLWNvbnRlbnQlMkZ1cGxvYWRzJTJGMjAyMSUyRjA5JTJGSU1HXzY4MjYuanBnJmNhY2hlTWFya2VyPTE3NTAxNzMwMzMtODMwNTY2JnRva2VuPTc2Zjc4YjU2NDMxMDIwYTY.q.jpg",
  },
  {
    title: "Printed & Knitted Cushions",
    description: "Soft knitted and printed cushions in various textures and contemporary patterns.",
    priceRange: "₹400 – ₹1,500",
    image: "https://m.media-amazon.com/images/I/71WzejMNNLL._AC_UF894,1000_QL80_.jpg",
  },
  {
    title: "Woven Cushions",
    description: "Traditional woven cushions in natural fibers with ethnic and geometric motifs.",
    priceRange: "₹500 – ₹1,800",
    image: "https://www.jiomart.com/images/product/original/rveuxcbpdf/nature4u-home-boho-hand-woven-throw-cushion-covers-set-of-2-size-18-x-18-product-images-orveuxcbpdf-p602956870-0-202307051734.jpg?im=Resize=(420,420)",
  },
  {
    title: "Tufted Cushions",
    description: "Plush tufted cushions with button details and rich textures for comfort and style.",
    priceRange: "₹700 – ₹2,200",
    image: "https://ikiru.in/cdn/shop/products/buy-cushion-cover-multi-colour-cotton-abstract-tufted-cushion-cover-for-living-room-and-home-by-sashaa-world-on-ikiru-online-store-4.jpg?v=1739204544&width=540",
  },
]

const bathmats = [
  {
    title: "Luxury Bathmats",
    description: "Premium quality bathmats with superior absorbency and plush comfort.",
    priceRange: "₹800 – ₹3,000",
    image: "https://m.media-amazon.com/images/I/81vSEefvOXL._AC_UF894,1000_QL80_.jpg",
  },
  {
    title: "JQ & Woven Bathmats",
    description: "Jacquard and woven bathmats with intricate patterns and durable construction.",
    priceRange: "₹700 – ₹2,500",
    image: "https://vardhmancreations.com/admincms/images/TP-GlsVtFESoC1H-ssss1.jpg",
  },
  {
    title: "Microfiber Bathmat",
    description: "Quick-dry microfiber bathmats with excellent water absorption and easy maintenance.",
    priceRange: "₹400 – ₹1,500",
    image: "https://rukminim2.flixcart.com/image/480/640/xif0q/mat/m/4/o/medium-microfiber-bath-mat-super-absorbent-anti-skid-mats-for-original-imagsggqayea7jbg.jpeg?q=90",
  },
  {
    title: "Reversible Bathmat",
    description: "Dual-sided bathmats offering two different designs or colors in one product.",
    priceRange: "₹500 – ₹1,800",
    image: "https://m.media-amazon.com/images/I/81OL2FY-u-L._AC_UF894,1000_QL80_.jpg",
  },
  {
    title: "Promotional Bathmats",
    description: "Cost-effective bathmats perfect for bulk orders and promotional purposes.",
    priceRange: "₹200 – ₹800",
    image: "https://vardhmancreations.com/admincms/images/TP-I6buD0jVsQe9-VCP%20BM%20100497%20Cotton%20Tufted%20Bathmats%20With%20Tassels%2040x60%20cm%20Rust%20-%20White.JPG",
  },
  {
    title: "Shaped Bathmat",
    description: "Uniquely shaped bathmats including oval, round, and contoured designs.",
    priceRange: "₹600 – ₹2,200",
    image: "https://cpimg.tistatic.com/05083850/b/5/Floral-Shaped-Bath-Mat.jpg",
  },
  {
    title: "Multi Bathmats",
    description: "Multi-piece bathmat sets for comprehensive bathroom floor coverage.",
    priceRange: "₹800 – ₹3,500",
    image: "https://5.imimg.com/data5/KL/BB/GLADMIN-22111537/multi-bath-mats-500x500.jpg",
  },
]

const throws = [
  {
    title: "Textured Throws",
    description: "Cozy throws with rich textures including cable knit, waffle weave, and chunky patterns.",
    priceRange: "₹800 – ₹3,000",
    image: "https://m.media-amazon.com/images/I/91UkTEu-VeL._AC_UF894,1000_QL80_.jpg",
  },
  {
    title: "Tufted Throw",
    description: "Luxurious tufted throws with dimensional texture and premium comfort.",
    priceRange: "₹1,200 – ₹4,000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyVBx4DmZZmCAWWA65SGYYAAAN-vquqiK2qg&s",
  },
  {
    title: "Woven Throw",
    description: "Traditional woven throws in natural fibers with classic and contemporary patterns.",
    priceRange: "₹900 – ₹3,500",
    image: "https://thoppia.com/wp-content/uploads/2019/12/Handwoven-Cotton-Throw-GreyYellow.jpg",
  },
]

const poufsStorage = [
  {
    title: "Designer Poufs",
    description: "Stylish poufs with contemporary designs perfect for modern living spaces.",
    priceRange: "₹2,000 – ₹8,000",
    image: "https://5.imimg.com/data5/CS/JF/GLADMIN-41674558/designer-poufs-500x500.png",
  },
  {
    title: "Jute & Stools",
    description: "Natural jute poufs and stools combining functionality with eco-friendly materials.",
    priceRange: "₹1,500 – ₹5,000",
    image: "https://m.media-amazon.com/images/I/61Q7dB7es4L._AC_UF894,1000_QL80_.jpg",
  },
  {
    title: "Macrame Poufs",
    description: "Handcrafted macrame poufs with intricate knotwork and bohemian appeal.",
    priceRange: "₹1,800 – ₹6,000",
    image: "https://su-kham.com/cdn/shop/products/Beige-Macrame-Pouf-Ottoman-Sukham-Home-Wood-Furniture-Online-1.jpg?v=1682054430",
  },
]

const storage = [
  {
    title: "Jute Baskets",
    description: "Eco-friendly jute storage baskets in various sizes for organized living.",
    priceRange: "₹400 – ₹2,000",
    image: "https://m.media-amazon.com/images/I/811hYXo1y+L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "Macrame Baskets",
    description: "Handwoven macrame storage baskets combining functionality with artistic design.",
    priceRange: "₹600 – ₹2,500",
    image: "https://thegharnish.com/cdn/shop/files/2_b87d8ca2-a58d-40d1-8e98-826e1ce07d6b.jpg?v=1725301485",
  },
  {
    title: "Woven Baskets",
    description: "Traditional woven storage baskets in natural materials for versatile organization.",
    priceRange: "₹500 – ₹2,200",
    image: "https://m.media-amazon.com/images/I/71IkCzYSgbL._AC_UF1000,1000_QL80_.jpg",
  },
]

const homeEssentials = [
  {
    title: "Towels",
    description: "Premium quality towels in various sizes and absorbency levels for bathroom and kitchen use.",
    priceRange: "₹300 – ₹1,500",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/57/Zusammengelegte_Handt%C3%BCcher.jpg",
  },
  {
    title: "Table Runner",
    description: "Elegant table runners in various patterns and materials for dining table decoration.",
    priceRange: "₹400 – ₹1,800",
    image: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Q82847s.jpg?im=Resize,width=750",
  },
  {
    title: "Shower Curtains",
    description: "Waterproof and decorative shower curtains in multiple designs and sizes.",
    priceRange: "₹600 – ₹2,500",
    image: "https://m.media-amazon.com/images/I/81vRlb0G26L.jpg",
  },
  {
    title: "Placemats",
    description: "Protective and decorative placemats in various materials for dining table settings.",
    priceRange: "₹200 – ₹800",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdTf7RXfOdM-UD1GKlJ5bXIO_Sm9CRzVcYqA&s",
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
    title: "Natural fibers",
    detail: "Premium cotton, jute, and wool with eco-friendly processing for durability, comfort, and sustainable living.",
    spec: "OEKO-TEX certified",
  },
  {
    title: "Performance textiles",
    detail: "Advanced microfiber and blended materials with stain resistance, quick-dry properties, and colorfastness.",
    spec: "Fade resistant",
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
                Premium home textiles and accessories for modern living spaces.
              </h1>
              <p className="text-muted-foreground">
                Explore our extensive collection of rugs, cushions, bathmats, throws, storage solutions, and home essentials. Quality craftsmanship meets contemporary design.
              </p>
            </div>
            <div className="flex gap-3">
              {[
                { label: "Core categories", value: "Home Textiles" },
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
          <div className="mx-auto max-w-6xl space-y-6">
            <AccordionSection
              title="Rugs"
              subtitle="Premium floor coverings in various styles and materials"
              count={5}
              products={rugs}
              defaultOpen={true}
            />
            
            <AccordionSection
              title="Cushions"
              subtitle="Comfort and style for every living space"
              count={5}
              products={cushions}
            />
            
            <AccordionSection
              title="Bathmats"
              subtitle="Complete bathroom textile solutions"
              count={11}
              products={bathmats}
            />
            
            <AccordionSection
              title="Throws"
              subtitle="Cozy textiles for warmth and decoration"
              count={3}
              products={throws}
            />
            
            <AccordionSection
              title="Poufs & Stools"
              subtitle="Functional seating and storage solutions"
              count={4}
              products={poufsStorage}
            />
            
            <AccordionSection
              title="Storage"
              subtitle="Stylish organization with natural materials"
              count={3}
              products={storage}
            />
            
            <AccordionSection
              title="Home Essentials"
              subtitle="Daily use textiles for modern living"
              count={4}
              products={homeEssentials}
            />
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
                <li>- OEKO-TEX certified fabrics ensuring harmful substance-free textiles for safe home use.</li>
                <li>- Colorfastness testing and shrinkage control for long-lasting appearance and fit.</li>
                <li>- Antimicrobial treatments on bathmats and towels with documented efficacy ratings.</li>
                <li>- Durability testing for high-traffic items with wash cycle and wear resistance certification.</li>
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
