import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="px-4 pb-2.5 pt-2.5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2.25rem] border border-border/70 bg-card/80 p-4 shadow-[0_-30px_120px_-80px_rgba(15,23,42,1)]">
        <div className="grid gap-2.5 md:grid-cols-[1.3fr_1fr_1.1fr]">
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background font-semibold">
                VK
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Since 2021</p>
                <p className="text-base font-semibold">VK IMPEX</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              We source and import premium furniture, lighting, textiles, and décor products with transparent logistics and reliable quality control.
            </p>
            <Link href="/about" className="pill-link inline-flex w-fit">
              Read more
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Navigate</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href} className="text-muted-foreground transition hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.4em]">Contact</p>
            <Link href="tel:+918930700457" className="flex items-center gap-3 text-foreground transition hover:text-accent">
              <Phone size={16} /> +91 89307 00457
            </Link>
            <Link
              href="mailto:info.vkimpex@yahoo.com"
              className="flex items-center gap-3 transition hover:text-accent"
            >
              <Mail size={16} /> info.vkimpex@yahoo.com
            </Link>
            <p className="flex gap-3">
              <MapPin size={16} className="mt-1 shrink-0" /> House-1265, Near Govt High School, Dhand (9), Kaithal,
              Haryana 136020
            </p>
          </div>
        </div>

        <div className="mt-2.5 flex flex-col gap-2 border-t border-border/60 pt-2.5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VK IMPEX. All rights reserved.</p>
          <p>Interior products | Furniture | Lighting | Textiles & Décor</p>
        </div>
      </div>
    </footer>
  )
}
