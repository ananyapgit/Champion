import type { Metadata } from "next"
import { Playfair_Display, Cormorant_Garamond, Cinzel, Source_Serif_4 } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair"
})
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant"
})
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel"
})
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source-serif"
})

export const metadata: Metadata = {
  title: "Gadyapatana Digital Archive Experience",
  description:
    "Premium, cinematic web experience honouring Diwakar Vashishta’s Gadyapatana Sanskrit Recitation victory on 28 February 2026.",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Gadyapatana Digital Archive Experience",
    description:
      "A production-grade cinematic archive celebrating a landmark Sanskrit recitation triumph.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Gadyapatana Digital Archive Experience",
    description:
      "A production-grade cinematic archive celebrating a landmark Sanskrit recitation triumph."
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${cinzel.variable} ${sourceSerif.variable} antialiased bg-ivory text-maroon`}
      >
        {children}
      </body>
    </html>
  )
}
