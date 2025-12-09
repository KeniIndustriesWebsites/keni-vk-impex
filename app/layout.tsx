import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" })

export const metadata: Metadata = {
  title: "VK IMPEX - Interior & Décor Products",
  description:
    "Trading and importing of premium furniture, lighting, textiles, and décor products for residential, hospitality, and commercial projects since 2021",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="blob-lg absolute -top-20 right-0 rounded-full bg-linear-to-br from-primary/15 via-primary/5 to-transparent blur-3xl" />
            <div className="blob-md absolute bottom-0 left-[-10%] rounded-full bg-linear-to-tr from-accent/20 via-accent/5 to-transparent blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,23,41,0.05),transparent_60%)]" />
          </div>
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
