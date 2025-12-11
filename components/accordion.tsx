"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  title: string
  description: string
  priceRange: string
  image: string
}

interface AccordionSectionProps {
  title: string
  subtitle: string
  count: number
  products: Product[]
  defaultOpen?: boolean
}

export function AccordionSection({ title, subtitle, count, products, defaultOpen = false }: AccordionSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="rounded-[2.5rem] border border-border/70 bg-card/85 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left transition-colors hover:bg-card/95"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Segment</p>
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-border/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              {count} categories
            </span>
            <ChevronDown 
              size={20} 
              className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            />
          </div>
        </div>
      </button>
      
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="px-6 pb-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product.title} className="rounded-2xl border border-border/50 bg-background/70 p-4 transition-transform hover:scale-[1.02]">
                <div className="relative mb-3 h-48 overflow-hidden rounded-2xl border border-border/40 bg-card/60">
                  {product.image?.trim() ? (
                    <Image
                      src={product.image}
                      alt={`${product.title} showcase`}
                      fill
                      sizes="(min-width: 1024px) 240px, (min-width: 768px) 300px, 100vw"
                      className="object-cover transition-transform hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.4em] text-muted-foreground">
                      Add image
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold leading-tight">{product.title}</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground whitespace-nowrap ml-2">
                      {product.priceRange}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground overflow-hidden" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>{product.description}</p>
                  <Link 
                    href="/contact" 
                    className="inline-flex text-sm font-medium text-accent underline-offset-4 hover:underline transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
