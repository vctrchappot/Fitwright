import type { Metadata } from "next"
import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

// The site shows every preset, so it loads every preset's fonts under its own
// variable; presets.css maps them into --font-sans and --font-mono.
// A user's app loads only its preset's fonts, straight into those slots.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  preload: false,
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Fitwright",
  description: "Blocks that fit together, for marketing sites and SaaS apps.",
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
        inter.variable,
        geist.variable,
        geistMono.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
