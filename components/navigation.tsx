"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-4 z-50 mb-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-border/60 bg-background/70 px-4 py-3 text-sm shadow-[0_20px_80px_-60px_rgba(15,23,42,1)] backdrop-blur-2xl">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background text-base">VK</div>
            <span className="hidden sm:inline tracking-[0.3em] text-xs text-muted-foreground">IMPEX</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact" className="pill-link">
              Work with us
            </Link>
          </div>

          <button
            className="md:hidden rounded-full border border-border/60 p-2"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-3 rounded-3xl border border-border/70 bg-background/90 p-6 shadow-[0_30px_120px_-70px_rgba(15,23,42,1)] backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-4 text-base">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground transition hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/products"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3 text-background"
              onClick={() => setIsOpen(false)}
            >
              View catalogue
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
