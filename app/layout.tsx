import { TikTok_Sans, Barlow_Condensed } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { Metadata } from "next"
import TopSlider from "@/components/layout/TopSlider"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Separator } from "@/components/ui/separator"
import Category from "@/components/layout/Category"

const tiktokSans = TikTok_Sans({
  subsets: ["latin"],
  variable: "--font-tiktok-sans",
})
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-barlow-condensed",
})

export const metadata: Metadata = {
  title: "Supgor | Best Grocery Store in Bangladesh",
  description: "Grocery Store in Bangladesh",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        tiktokSans.variable,
        "font-tiktok-sans",
        barlowCondensed.variable
      )}
    >
      <body>
        <header>
          <section className="bg-primary-foreground">
            <TopSlider />
          </section>
          <nav>
            <Navbar />
          </nav>
          <Separator />
          <nav>
            <Category />
          </nav>
          <Separator />
        </header>
        <main className="min-h-dvh">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
