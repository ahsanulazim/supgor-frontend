import { TikTok_Sans, Barlow_Condensed } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { Metadata } from "next"
import Footer from "@/components/layout/Footer"
import Dock from "@/components/layout/Dock"
import { TooltipProvider } from "@/components/ui/tooltip"
import Header from "@/components/layout/Header"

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
  icons: {
    icon: "/assets/favicon.png",
  },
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
        <TooltipProvider>
          <Header>
            <main className="min-h-dvh">{children}</main>

            <Footer />
            <Dock />
          </Header>
        </TooltipProvider>
      </body>
    </html>
  )
}
